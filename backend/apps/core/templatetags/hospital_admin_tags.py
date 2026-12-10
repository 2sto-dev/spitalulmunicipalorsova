"""Dynamic analytics template tags for the Spitalul Municipal Orșova Admin Dashboard."""

from django import template
from django.conf import settings
from django.db.models import Avg, Count, Q

from apps.careers.models import CareerPost
from apps.core.models import HospitalProfile
from apps.departments.models import Department
from apps.doctors.models import Doctor
from apps.documents.models import DocumentCategory, OfficialDocument
from apps.feedback.models import ContactMessage, PatientFeedback
from apps.gallery.models import GalleryPhoto

register = template.Library()


@register.simple_tag
def get_hospital_admin_metrics() -> dict:
    """Compute live hospital CMS metrics dynamically from the database."""
    profile = HospitalProfile.get_active()

    total_docs = OfficialDocument.objects.filter(is_active=True).count()
    raw_categories = list(
        DocumentCategory.objects.filter(is_active=True)
        .annotate(doc_count=Count('documents', filter=Q(documents__is_active=True)))
        .order_by('-doc_count', 'order')
    )
    doc_categories = []
    for cat in raw_categories:
        pct = round((cat.doc_count / total_docs) * 100, 1) if total_docs else 0
        doc_categories.append({
            'id': cat.id,
            'slug': cat.slug,
            'name': cat.name,
            'badge_color': cat.badge_color,
            'count': cat.doc_count,
            'percent': pct,
        })

    yearly_qs = list(
        OfficialDocument.objects.filter(is_active=True)
        .values('year')
        .annotate(total=Count('id'))
        .order_by('year')
    )
    max_year_total = max((row['total'] for row in yearly_qs), default=1) or 1
    yearly_docs = [
        {
            'year': row['year'],
            'total': row['total'],
            'height_pct': max(12, round((row['total'] / max_year_total) * 100)),
        }
        for row in yearly_qs
    ]

    feedback_stats = PatientFeedback.objects.aggregate(
        avg_rating=Avg('rating'),
        total=Count('id'),
        unreviewed=Count('id', filter=Q(is_reviewed=False)),
    )
    avg_rating = round(float(feedback_stats['avg_rating'] or 0.0), 2)

    active_careers = list(
        CareerPost.objects.filter(is_active=True, status__in=['activ', 'in_desfasurare'])
        .order_by('deadline_date')[:5]
    )
    recent_feedback = list(
        PatientFeedback.objects.select_related('department').order_by('-created_at')[:5]
    )

    return {
        'profile': profile,
        'site_public_url': getattr(settings, 'SITE_PUBLIC_URL', 'http://localhost:3000'),
        'counts': {
            'documents': total_docs,
            'departments': Department.objects.filter(is_active=True).count(),
            'doctors': Doctor.objects.filter(is_active=True).count(),
            'head_doctors': Doctor.objects.filter(is_active=True, is_head=True).count(),
            'gallery_photos': GalleryPhoto.objects.filter(is_active=True).count(),
            'active_careers': CareerPost.objects.filter(
                is_active=True, status__in=['activ', 'in_desfasurare']
            ).count(),
            'total_careers': CareerPost.objects.filter(is_active=True).count(),
            'feedback_total': feedback_stats['total'] or 0,
            'feedback_unreviewed': feedback_stats['unreviewed'] or 0,
            'avg_rating': avg_rating,
            'contact_unresolved': ContactMessage.objects.filter(is_resolved=False).count(),
        },
        'doc_categories': doc_categories,
        'yearly_docs': yearly_docs,
        'active_careers': active_careers,
        'recent_feedback': recent_feedback,
    }

"""Core healthcheck and unified portal bootstrap API views."""

from django.db.models import Count, Q
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.careers.models import CareerPost
from apps.careers.serializers import CareerPostSerializer
from apps.core.models import HospitalProfile, InstitutionalLink
from apps.core.serializers import HospitalProfileSerializer, InstitutionalLinkSerializer
from apps.departments.models import Department, DepartmentCategory
from apps.departments.serializers import (
    DepartmentCategorySerializer,
    DepartmentSerializer,
)
from apps.doctors.models import Doctor
from apps.doctors.serializers import DoctorSerializer
from apps.documents.views import get_documents_facets
from apps.gallery.models import GalleryCategory, GalleryPhoto
from apps.gallery.serializers import GalleryCategorySerializer, GalleryPhotoSerializer
from apps.patient_guide.models import PatientInfoItem, TriageLevel
from apps.patient_guide.serializers import PatientInfoItemSerializer, TriageLevelSerializer


class HealthCheckView(APIView):
    """Service readiness probe reporting live entity counts."""

    permission_classes = [permissions.AllowAny]

    def get(self, request):
        facets = get_documents_facets()
        return Response({
            'status': 'ok',
            'service': 'spitalul-municipal-orsova-api',
            'counts': {
                'departments': Department.objects.filter(is_active=True).count(),
                'doctors': Doctor.objects.filter(is_active=True).count(),
                'documents': facets['total_documents'],
                'gallery_photos': GalleryPhoto.objects.filter(is_active=True).count(),
                'careers': CareerPost.objects.filter(is_active=True).count(),
            },
        })


class HospitalOverviewView(APIView):
    """Return dynamic hospital configuration and initial datasets for SSR/ISR."""

    permission_classes = [permissions.AllowAny]

    def get(self, request):
        profile = HospitalProfile.get_active()
        links = InstitutionalLink.objects.filter(is_active=True).order_by('section', 'order', 'id')

        dept_categories = (
            DepartmentCategory.objects.filter(is_active=True)
            .annotate(
                departments_count=Count(
                    'departments',
                    filter=Q(departments__is_active=True),
                )
            )
            .order_by('order', 'name')
        )
        departments = (
            Department.objects.filter(is_active=True)
            .select_related('category')
            .prefetch_related('services')
            .order_by('order', 'name')
        )
        doctors = (
            Doctor.objects.filter(is_active=True)
            .select_related('department')
            .order_by('order', 'name')
        )

        gallery_categories = (
            GalleryCategory.objects.filter(is_active=True)
            .annotate(
                photos_count=Count(
                    'photos',
                    filter=Q(photos__is_active=True),
                )
            )
            .order_by('order', 'name')
        )
        gallery_photos = (
            GalleryPhoto.objects.filter(is_active=True)
            .select_related('category')
            .order_by('order', '-created_at')
        )

        careers = (
            CareerPost.objects.filter(is_active=True)
            .select_related('department')
            .prefetch_related('attachments__document')
            .order_by('order', '-publication_date')
        )

        triage_levels = TriageLevel.objects.filter(is_active=True).order_by('order', 'id')
        info_items = PatientInfoItem.objects.filter(is_active=True).order_by('section', 'order', 'id')

        return Response({
            'profile': HospitalProfileSerializer(profile).data if profile else None,
            'institutional_links': {
                'footer_patients': InstitutionalLinkSerializer(
                    [l for l in links if l.section == 'footer_patients'],
                    many=True,
                ).data,
                'footer_partners': InstitutionalLinkSerializer(
                    [l for l in links if l.section == 'footer_partners'],
                    many=True,
                ).data,
            },
            'triage_levels': TriageLevelSerializer(triage_levels, many=True).data,
            'patient_guide': {
                'admission_docs': PatientInfoItemSerializer(
                    [i for i in info_items if i.section == 'admission_doc'],
                    many=True,
                ).data,
                'patient_rights': PatientInfoItemSerializer(
                    [i for i in info_items if i.section == 'patient_right'],
                    many=True,
                ).data,
            },
            'department_categories': DepartmentCategorySerializer(dept_categories, many=True).data,
            'departments': DepartmentSerializer(departments, many=True).data,
            'doctors': DoctorSerializer(doctors, many=True).data,
            'gallery_categories': GalleryCategorySerializer(gallery_categories, many=True).data,
            'gallery_photos': GalleryPhotoSerializer(gallery_photos, many=True).data,
            'careers': CareerPostSerializer(careers, many=True).data,
            'documents_facets': get_documents_facets(),
        })

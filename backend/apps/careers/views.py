"""Careers and recruitment postings API ViewSet."""

from rest_framework import viewsets
from rest_framework.filters import OrderingFilter, SearchFilter
from apps.careers.models import CareerPost
from apps.careers.serializers import CareerPostSerializer


class CareerPostViewSet(viewsets.ReadOnlyModelViewSet):
    """List and filter recruitment announcements and downloadable contest files."""

    serializer_class = CareerPostSerializer
    lookup_field = 'slug'
    pagination_class = None
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'description', 'department_name']
    ordering_fields = ['order', 'publication_date', 'deadline_date']

    def get_queryset(self):
        queryset = (
            CareerPost.objects.filter(is_active=True)
            .select_related('department')
            .prefetch_related('attachments__document')
        )
        status_filter = self.request.query_params.get('status')
        if status_filter and status_filter != 'toate':
            queryset = queryset.filter(status=status_filter)
        return queryset.order_by('order', '-publication_date')

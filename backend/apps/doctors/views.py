"""Doctors directory API ViewSet."""

from rest_framework import viewsets
from rest_framework.filters import OrderingFilter, SearchFilter
from apps.doctors.models import Doctor
from apps.doctors.serializers import DoctorSerializer


class DoctorViewSet(viewsets.ReadOnlyModelViewSet):
    """List, search, and retrieve physicians and medical staff."""

    serializer_class = DoctorSerializer
    lookup_field = 'slug'
    pagination_class = None
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'specialty', 'title', 'room', 'department__name']
    ordering_fields = ['order', 'name']

    def get_queryset(self):
        queryset = Doctor.objects.filter(is_active=True).select_related('department')
        department_slug = self.request.query_params.get('department')
        is_head = self.request.query_params.get('is_head')
        if department_slug:
            queryset = queryset.filter(department__slug=department_slug)
        if is_head in {'true', '1'}:
            queryset = queryset.filter(is_head=True)
        return queryset.order_by('order', 'name')

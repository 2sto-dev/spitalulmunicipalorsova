"""Department and DepartmentCategory API ViewSets."""

from django.db.models import Count, Q
from rest_framework import viewsets
from rest_framework.filters import OrderingFilter, SearchFilter
from apps.departments.models import Department, DepartmentCategory
from apps.departments.serializers import (
    DepartmentCategorySerializer,
    DepartmentSerializer,
)


class DepartmentCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """List active department categories with live department counts."""

    serializer_class = DepartmentCategorySerializer
    pagination_class = None

    def get_queryset(self):
        return (
            DepartmentCategory.objects.filter(is_active=True)
            .annotate(
                departments_count=Count(
                    'departments',
                    filter=Q(departments__is_active=True),
                )
            )
            .order_by('order', 'name')
        )


class DepartmentViewSet(viewsets.ReadOnlyModelViewSet):
    """List and filter medical departments, ambulatory clinics, and support units."""

    serializer_class = DepartmentSerializer
    lookup_field = 'slug'
    pagination_class = None
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'description', 'head_doctor_label', 'services__name']
    ordering_fields = ['order', 'name']

    def get_queryset(self):
        queryset = (
            Department.objects.filter(is_active=True)
            .select_related('category')
            .prefetch_related('services')
        )
        category_slug = self.request.query_params.get('category')
        if category_slug and category_slug != 'toate':
            if category_slug == 'spitalizare':
                queryset = queryset.filter(category__slug__in=['spitalizare', 'urgenta'])
            else:
                queryset = queryset.filter(category__slug=category_slug)
        return queryset.order_by('order', 'name')

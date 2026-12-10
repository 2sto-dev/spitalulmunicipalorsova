"""Hospital photo gallery API ViewSets."""

from django.db.models import Count, Q
from rest_framework import viewsets
from rest_framework.filters import OrderingFilter, SearchFilter
from apps.gallery.models import GalleryCategory, GalleryPhoto
from apps.gallery.serializers import GalleryCategorySerializer, GalleryPhotoSerializer


class GalleryCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """List active gallery filter categories with live photo counts."""

    serializer_class = GalleryCategorySerializer
    pagination_class = None

    def get_queryset(self):
        return (
            GalleryCategory.objects.filter(is_active=True)
            .annotate(
                photos_count=Count(
                    'photos',
                    filter=Q(photos__is_active=True),
                )
            )
            .order_by('order', 'name')
        )


class GalleryPhotoViewSet(viewsets.ReadOnlyModelViewSet):
    """List hospital gallery images with optional category or hero_slot filter."""

    serializer_class = GalleryPhotoSerializer
    lookup_field = 'slug'
    pagination_class = None
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'description', 'tag']
    ordering_fields = ['order', 'created_at']

    def get_queryset(self):
        queryset = GalleryPhoto.objects.filter(is_active=True).select_related('category')
        category_slug = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        if category_slug and category_slug != 'toate':
            queryset = queryset.filter(category__slug=category_slug)
        if featured in {'true', '1'}:
            queryset = queryset.filter(is_featured=True)
        return queryset.order_by('order', '-created_at')

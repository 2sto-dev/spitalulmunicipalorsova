"""Official PDF documents API ViewSet with dynamic facets and server-side pagination."""

from django.db.models import Count, Q
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.filters import OrderingFilter, SearchFilter
from rest_framework.response import Response
from apps.documents.models import DocumentCategory, OfficialDocument
from apps.documents.serializers import (
    DocumentCategorySerializer,
    OfficialDocumentSerializer,
)


def get_documents_facets() -> dict:
    """Compute live document counts per category and available years from DB."""
    active_docs = OfficialDocument.objects.filter(is_active=True)
    categories = (
        DocumentCategory.objects.filter(is_active=True)
        .annotate(
            documents_count=Count(
                'documents',
                filter=Q(documents__is_active=True),
            )
        )
        .order_by('order', 'name')
    )
    years = list(
        active_docs.values_list('year', flat=True).distinct().order_by('-year')
    )
    return {
        'total_documents': active_docs.count(),
        'categories': DocumentCategorySerializer(categories, many=True).data,
        'years': years,
    }


class DocumentCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """List active document categories with live counts."""

    serializer_class = DocumentCategorySerializer
    pagination_class = None

    def get_queryset(self):
        return (
            DocumentCategory.objects.filter(is_active=True)
            .annotate(
                documents_count=Count(
                    'documents',
                    filter=Q(documents__is_active=True),
                )
            )
            .order_by('order', 'name')
        )


class OfficialDocumentViewSet(viewsets.ReadOnlyModelViewSet):
    """Search, filter by category/year, and paginate official hospital PDFs."""

    serializer_class = OfficialDocumentSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'original_filename', 'description']
    ordering_fields = ['year', 'created_at', 'title']

    def get_queryset(self):
        queryset = OfficialDocument.objects.filter(is_active=True).select_related('category')
        category_slug = self.request.query_params.get('category')
        year = self.request.query_params.get('year')

        if category_slug and category_slug != 'toate':
            queryset = queryset.filter(category__slug=category_slug)
        if year and year != 'toate':
            try:
                queryset = queryset.filter(year=int(year))
            except ValueError:
                pass
        return queryset.order_by('-year', '-created_at', 'title')

    @action(detail=False, methods=['get'], url_path='facets')
    def facets(self, request):
        """Return live category counts and distinct years for filter dropdowns."""
        return Response(get_documents_facets())

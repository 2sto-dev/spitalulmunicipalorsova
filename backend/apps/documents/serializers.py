"""Serializers for official hospital PDFs and dynamic document categories."""

from rest_framework import serializers
from apps.core.serializers import get_media_url
from apps.documents.models import DocumentCategory, OfficialDocument


class DocumentCategorySerializer(serializers.ModelSerializer):
    """Serialize document categories along with dynamic document counts."""

    documents_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = DocumentCategory
        fields = ['id', 'slug', 'name', 'badge_color', 'description', 'order', 'documents_count']


class OfficialDocumentSerializer(serializers.ModelSerializer):
    """Serialize official PDF document with category details and same-origin download URL."""

    category_slug = serializers.CharField(source='category.slug', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    badge_color = serializers.CharField(source='category.badge_color', read_only=True)
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = OfficialDocument
        fields = [
            'id',
            'external_id',
            'title',
            'category_slug',
            'category_name',
            'badge_color',
            'year',
            'month',
            'date_published',
            'file_url',
            'original_filename',
            'file_size_bytes',
            'file_size_display',
            'description',
        ]

    def get_file_url(self, obj) -> str | None:
        return get_media_url(obj.file)

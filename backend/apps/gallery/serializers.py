"""Serializers for dynamic photo gallery categories and photographs."""

from rest_framework import serializers
from apps.core.serializers import get_media_url
from apps.gallery.models import GalleryCategory, GalleryPhoto


class GalleryCategorySerializer(serializers.ModelSerializer):
    """Serialize photo gallery category tabs with active image counts."""

    photos_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = GalleryCategory
        fields = ['id', 'slug', 'name', 'order', 'photos_count']


class GalleryPhotoSerializer(serializers.ModelSerializer):
    """Serialize hospital gallery photograph with relative image URL."""

    category_slug = serializers.CharField(source='category.slug', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = GalleryPhoto
        fields = [
            'id',
            'slug',
            'title',
            'category_slug',
            'category_name',
            'tag',
            'description',
            'image_url',
            'hero_slot',
            'is_featured',
            'order',
        ]

    def get_image_url(self, obj) -> str | None:
        return get_media_url(obj.image)

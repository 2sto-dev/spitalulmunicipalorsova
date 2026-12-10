"""Serializers for department categories and medical departments."""

from rest_framework import serializers
from apps.departments.models import Department, DepartmentCategory


class DepartmentCategorySerializer(serializers.ModelSerializer):
    """Serialize dynamic department categories with active department counts."""

    departments_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = DepartmentCategory
        fields = [
            'id',
            'slug',
            'name',
            'filter_label',
            'badge_label',
            'badge_variant',
            'order',
            'departments_count',
        ]


class DepartmentSerializer(serializers.ModelSerializer):
    """Serialize a hospital department with ordered services and category metadata."""

    category_slug = serializers.CharField(source='category.slug', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    badge_label = serializers.CharField(source='category.badge_label', read_only=True)
    badge_variant = serializers.CharField(source='category.badge_variant', read_only=True)
    services = serializers.SerializerMethodField()

    class Meta:
        model = Department
        fields = [
            'id',
            'slug',
            'name',
            'category_slug',
            'category_name',
            'badge_label',
            'badge_variant',
            'description',
            'location',
            'phone_extension',
            'head_doctor_label',
            'icon_name',
            'schema_specialty',
            'services',
            'order',
        ]

    def get_services(self, obj) -> list[str]:
        return [srv.name for srv in obj.services.all()]

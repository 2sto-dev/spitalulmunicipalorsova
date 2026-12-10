"""Serializers for physicians and medical staff."""

from rest_framework import serializers
from apps.core.serializers import get_media_url
from apps.doctors.models import Doctor


class DoctorSerializer(serializers.ModelSerializer):
    """Serialize Doctor model with department slug and optional portrait URL."""

    department_slug = serializers.SerializerMethodField()
    department_name = serializers.SerializerMethodField()
    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = Doctor
        fields = [
            'id',
            'slug',
            'name',
            'title',
            'specialty',
            'department_slug',
            'department_name',
            'department_code',
            'schedule',
            'room',
            'bio',
            'photo_url',
            'is_head',
            'order',
        ]

    def get_department_slug(self, obj) -> str | None:
        return obj.department.slug if obj.department else (obj.department_code or None)

    def get_department_name(self, obj) -> str | None:
        return obj.department.name if obj.department else None

    def get_photo_url(self, obj) -> str | None:
        return get_media_url(obj.photo)

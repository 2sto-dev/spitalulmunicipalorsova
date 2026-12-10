"""Serializers for recruitment job postings and downloadable attachments."""

from rest_framework import serializers
from apps.careers.models import CareerAttachment, CareerPost
from apps.core.serializers import get_media_url


class CareerAttachmentSerializer(serializers.ModelSerializer):
    """Resolve attachment download URL from either direct upload or linked OfficialDocument."""

    url = serializers.SerializerMethodField()

    class Meta:
        model = CareerAttachment
        fields = ['id', 'name', 'url', 'order']

    def get_url(self, obj) -> str | None:
        if obj.file:
            return get_media_url(obj.file)
        if obj.document and obj.document.file:
            return get_media_url(obj.document.file)
        return None


class CareerPostSerializer(serializers.ModelSerializer):
    """Serialize recruitment competition with formatted dates and attachments."""

    status_label = serializers.CharField(source='get_status_display', read_only=True)
    attachments = CareerAttachmentSerializer(many=True, read_only=True)
    publication_date_formatted = serializers.SerializerMethodField()
    deadline_date_formatted = serializers.SerializerMethodField()

    class Meta:
        model = CareerPost
        fields = [
            'id',
            'slug',
            'title',
            'status',
            'status_label',
            'publication_date',
            'publication_date_formatted',
            'deadline_date',
            'deadline_date_formatted',
            'department_name',
            'description',
            'submission_note',
            'attachments',
            'order',
        ]

    def get_publication_date_formatted(self, obj) -> str:
        return obj.publication_date.strftime('%d.%m.%Y')

    def get_deadline_date_formatted(self, obj) -> str:
        return obj.deadline_date.strftime('%d.%m.%Y')

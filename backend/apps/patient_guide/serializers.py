"""Serializers for triage levels, patient guide items, and feedback forms."""

from rest_framework import serializers
from apps.feedback.models import ContactMessage, PatientFeedback
from apps.patient_guide.models import PatientInfoItem, TriageLevel


class TriageLevelSerializer(serializers.ModelSerializer):
    """Serialize CPU emergency triage level badge."""

    class Meta:
        model = TriageLevel
        fields = ['id', 'title', 'subtitle', 'color_variant', 'order']


class PatientInfoItemSerializer(serializers.ModelSerializer):
    """Serialize hospital admission requirement or patient right item."""

    class Meta:
        model = PatientInfoItem
        fields = ['id', 'section', 'highlight_prefix', 'content', 'order']


class PatientFeedbackCreateSerializer(serializers.ModelSerializer):
    """Validate and store patient satisfaction feedback submissions."""

    class Meta:
        model = PatientFeedback
        fields = ['id', 'patient_type', 'rating', 'department', 'comment', 'contact_email', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_comment(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 5:
            raise serializers.ValidationError('Vă rugăm să introduceți un mesaj de minimum 5 caractere.')
        return cleaned


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    """Validate and store direct secretariat contact form submissions."""

    class Meta:
        model = ContactMessage
        fields = ['id', 'full_name', 'email', 'phone', 'subject', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']

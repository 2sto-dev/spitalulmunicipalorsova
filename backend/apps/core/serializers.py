"""Core serializers for hospital profile, hero statistics, and institutional links."""

from rest_framework import serializers
from apps.core.models import HeroStat, HospitalProfile, InstitutionalLink


def get_media_url(file_field) -> str | None:
    """Return relative media URL (/media/...) for same-origin Next.js proxying."""
    if not file_field:
        return None
    try:
        return file_field.url
    except ValueError:
        return None


class HeroStatSerializer(serializers.ModelSerializer):
    """Serialize Hero statistics cards."""

    class Meta:
        model = HeroStat
        fields = ['id', 'value', 'label', 'icon_name', 'accent_variant', 'order']


class InstitutionalLinkSerializer(serializers.ModelSerializer):
    """Serialize configurable navigation and footer links."""

    class Meta:
        model = InstitutionalLink
        fields = ['id', 'section', 'label', 'url', 'is_external', 'order']


class HospitalProfileSerializer(serializers.ModelSerializer):
    """Serialize singleton HospitalProfile along with active hero stats."""

    hero_stats = serializers.SerializerMethodField()
    logo_url = serializers.SerializerMethodField()
    hero_image_url = serializers.SerializerMethodField()
    accreditation_image_url = serializers.SerializerMethodField()

    class Meta:
        model = HospitalProfile
        fields = [
            'id',
            'name',
            'short_name',
            'accreditation_badge',
            'category_label',
            'hero_badge',
            'hero_title_prefix',
            'hero_title_highlight',
            'hero_subtitle',
            'emergency_section_title',
            'emergency_section_description',
            'national_emergency_number',
            'address',
            'short_address',
            'street_address',
            'city',
            'county',
            'postal_code',
            'latitude',
            'longitude',
            'phone_primary',
            'phone_secondary',
            'fax',
            'email',
            'schedule_cpu_summary',
            'schedule_hospital',
            'schedule_ambulatory',
            'visiting_hours_weekday',
            'visiting_hours_weekend',
            'visiting_hours_note',
            'patient_rights_intro',
            'capacity_summary',
            'catchment_area',
            'footer_about',
            'copyright_holder',
            'logo_url',
            'hero_image_url',
            'accreditation_image_url',
            'hero_stats',
        ]

    def get_hero_stats(self, obj):
        stats = obj.hero_stats.filter(is_active=True).order_by('order', 'id')
        return HeroStatSerializer(stats, many=True).data

    def get_logo_url(self, obj):
        return get_media_url(obj.logo_image)

    def get_hero_image_url(self, obj):
        return get_media_url(obj.hero_image)

    def get_accreditation_image_url(self, obj):
        return get_media_url(obj.accreditation_image)

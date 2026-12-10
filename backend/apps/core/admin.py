"""Django Admin customization for Hospital Profile and Institutional Links."""

from django.contrib import admin
from apps.core.models import HeroStat, HospitalProfile, InstitutionalLink


class HeroStatInline(admin.TabularInline):
    model = HeroStat
    extra = 1
    fields = ('order', 'value', 'label', 'icon_name', 'accent_variant', 'is_active')


@admin.register(HospitalProfile)
class HospitalProfileAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone_primary', 'email', 'is_active', 'updated_at')
    list_filter = ('is_active',)
    inlines = [HeroStatInline]
    fieldsets = (
        ('Identitate & Acreditare', {
            'fields': ('name', 'short_name', 'accreditation_badge', 'category_label', 'is_active'),
        }),
        ('Secțiune Hero (Pagină Principală)', {
            'fields': ('hero_badge', 'hero_title_prefix', 'hero_title_highlight', 'hero_subtitle'),
        }),
        ('Urgențe CPU', {
            'fields': ('emergency_section_title', 'emergency_section_description', 'national_emergency_number'),
        }),
        ('Adresă & Coordonate GPS', {
            'fields': ('address', 'short_address', 'street_address', 'city', 'county', 'postal_code', 'latitude', 'longitude'),
        }),
        ('Contact & Orare', {
            'fields': (
                'phone_primary', 'phone_secondary', 'fax', 'email',
                'schedule_cpu_summary', 'schedule_hospital', 'schedule_ambulatory',
            ),
        }),
        ('Ghid Pacient & Program Vizită', {
            'fields': ('visiting_hours_weekday', 'visiting_hours_weekend', 'visiting_hours_note', 'patient_rights_intro'),
        }),
        ('Capacitate & Footer', {
            'fields': ('capacity_summary', 'catchment_area', 'footer_about', 'copyright_holder'),
        }),
        ('Sigle & Imagini Oficiale', {
            'fields': ('logo_image', 'hero_image', 'accreditation_image'),
        }),
    )


@admin.register(InstitutionalLink)
class InstitutionalLinkAdmin(admin.ModelAdmin):
    list_display = ('label', 'section', 'url', 'is_external', 'order', 'is_active')
    list_filter = ('section', 'is_external', 'is_active')
    list_editable = ('order', 'is_active')
    search_fields = ('label', 'url')

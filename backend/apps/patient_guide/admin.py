"""Django Admin configuration for triage levels and patient guide items."""

from django.contrib import admin
from apps.patient_guide.models import PatientInfoItem, TriageLevel


@admin.register(TriageLevel)
class TriageLevelAdmin(admin.ModelAdmin):
    list_display = ('title', 'subtitle', 'color_variant', 'order', 'is_active')
    list_editable = ('order', 'is_active')


@admin.register(PatientInfoItem)
class PatientInfoItemAdmin(admin.ModelAdmin):
    list_display = ('section', 'highlight_prefix', 'content', 'order', 'is_active')
    list_filter = ('section', 'is_active')
    list_editable = ('order', 'is_active')
    search_fields = ('highlight_prefix', 'content')

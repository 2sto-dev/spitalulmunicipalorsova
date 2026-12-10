"""Django Admin configuration for patient satisfaction feedback and contact inquiries."""

from django.contrib import admin
from apps.feedback.models import ContactMessage, PatientFeedback


@admin.action(description='Marchează sesizările selectate ca verificate')
def mark_reviewed(modeladmin, request, queryset):
    queryset.update(is_reviewed=True)


@admin.action(description='Marchează mesajele selectate ca soluționate')
def mark_resolved(modeladmin, request, queryset):
    queryset.update(is_resolved=True)


@admin.register(PatientFeedback)
class PatientFeedbackAdmin(admin.ModelAdmin):
    list_display = ('patient_type', 'rating', 'department', 'is_reviewed', 'created_at')
    list_filter = ('patient_type', 'rating', 'is_reviewed')
    list_editable = ('is_reviewed',)
    search_fields = ('comment', 'contact_email')
    actions = [mark_reviewed]


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('subject', 'full_name', 'email', 'phone', 'is_resolved', 'created_at')
    list_filter = ('is_resolved',)
    list_editable = ('is_resolved',)
    search_fields = ('full_name', 'email', 'subject', 'message')
    actions = [mark_resolved]

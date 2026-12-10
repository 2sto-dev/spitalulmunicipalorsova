"""Django Admin configuration for career job postings."""

from django.contrib import admin
from apps.careers.models import CareerAttachment, CareerPost


class CareerAttachmentInline(admin.TabularInline):
    model = CareerAttachment
    extra = 1
    fields = ('order', 'name', 'file', 'document')


@admin.register(CareerPost)
class CareerPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'status', 'department_name', 'publication_date', 'deadline_date', 'order', 'is_active')
    list_filter = ('status', 'is_active')
    list_editable = ('status', 'order', 'is_active')
    search_fields = ('title', 'description', 'department_name')
    prepopulated_fields = {'slug': ('title',)}
    inlines = [CareerAttachmentInline]

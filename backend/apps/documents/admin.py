"""Django Admin configuration for document categories and official PDFs."""

from django.contrib import admin
from apps.documents.models import DocumentCategory, OfficialDocument


@admin.register(DocumentCategory)
class DocumentCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'badge_color', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(OfficialDocument)
class OfficialDocumentAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'year', 'file_size_display', 'is_active', 'created_at')
    list_filter = ('category', 'year', 'is_active')
    search_fields = ('title', 'original_filename', 'description', 'external_id')
    list_per_page = 40
    readonly_fields = ('file_size_bytes', 'file_size_display', 'created_at', 'updated_at')

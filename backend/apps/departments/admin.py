"""Django Admin configuration for Department categories, sections, and services."""

from django.contrib import admin
from apps.departments.models import Department, DepartmentCategory, DepartmentService


class DepartmentServiceInline(admin.TabularInline):
    model = DepartmentService
    extra = 2
    fields = ('order', 'name')


@admin.register(DepartmentCategory)
class DepartmentCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'filter_label', 'badge_variant', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'location', 'phone_extension', 'order', 'is_active')
    list_filter = ('category', 'is_active')
    list_editable = ('order', 'is_active')
    search_fields = ('name', 'description', 'head_doctor_label', 'services__name')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [DepartmentServiceInline]

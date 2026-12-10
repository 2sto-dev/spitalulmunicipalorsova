"""Django Admin configuration for hospital doctors."""

from django.contrib import admin
from apps.doctors.models import Doctor


@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ('name', 'title', 'specialty', 'department', 'room', 'is_head', 'order', 'is_active')
    list_filter = ('is_head', 'is_active', 'department')
    list_editable = ('is_head', 'order', 'is_active')
    search_fields = ('name', 'specialty', 'title', 'room')
    prepopulated_fields = {'slug': ('name',)}

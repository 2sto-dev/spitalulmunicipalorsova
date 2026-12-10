"""Django Admin configuration for photo gallery."""

from django.contrib import admin
from apps.gallery.models import GalleryCategory, GalleryPhoto


@admin.register(GalleryCategory)
class GalleryCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(GalleryPhoto)
class GalleryPhotoAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'tag', 'hero_slot', 'is_featured', 'order', 'is_active')
    list_filter = ('category', 'hero_slot', 'is_featured', 'is_active')
    list_editable = ('hero_slot', 'is_featured', 'order', 'is_active')
    search_fields = ('title', 'description', 'tag')
    prepopulated_fields = {'slug': ('title',)}

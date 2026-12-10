"""Hospital photo gallery models with dynamic categories and Hero preview slots."""

from django.db import models
from django.utils.text import slugify
from apps.core.models import TimeStampedModel
from apps.core.validators import validate_image_file


class GalleryCategory(models.Model):
    """Dynamic category tabs for the hospital photo gallery."""

    slug = models.SlugField(unique=True, max_length=60, verbose_name='Cod Categorie (slug)')
    name = models.CharField(max_length=120, verbose_name='Denumire Categorie')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Categorie Galerie'
        verbose_name_plural = 'Categorii Galerie Foto'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.name


class GalleryPhoto(TimeStampedModel):
    """Curated hospital facility, medical equipment, or medical team photograph."""

    HERO_SLOT_CHOICES = [
        ('none', 'Doar în Galerie'),
        ('main', 'Preview Principal Hero'),
        ('thumb_1', 'Miniatură Hero 1'),
        ('thumb_2', 'Miniatură Hero 2'),
    ]

    title = models.CharField(max_length=200, verbose_name='Titlu Fotografie')
    slug = models.SlugField(unique=True, max_length=140, verbose_name='Identificator (slug)')
    category = models.ForeignKey(
        GalleryCategory,
        on_delete=models.PROTECT,
        related_name='photos',
        verbose_name='Categorie',
    )
    tag = models.CharField(max_length=80, verbose_name='Etichetă Vizuală (Tag)')
    description = models.TextField(verbose_name='Descriere')
    image = models.ImageField(
        upload_to='gallery/',
        validators=[validate_image_file],
        verbose_name='Imagine',
    )
    hero_slot = models.CharField(
        max_length=20,
        choices=HERO_SLOT_CHOICES,
        default='none',
        verbose_name='Poziție Preview Hero',
    )
    is_featured = models.BooleanField(default=False, verbose_name='Evidențiată')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, db_index=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', '-created_at']
        verbose_name = 'Fotografie Galerie'
        verbose_name_plural = 'Fotografii Galerie'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.title

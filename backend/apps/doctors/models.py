"""Physicians and medical staff directory models."""

from django.db import models
from django.utils.text import slugify
from apps.core.models import TimeStampedModel
from apps.core.validators import validate_image_file
from apps.departments.models import Department


class Doctor(TimeStampedModel):
    """Hospital physician or medical specialist with consultation schedule."""

    name = models.CharField(max_length=180, verbose_name='Nume și Prenume')
    slug = models.SlugField(unique=True, max_length=140, verbose_name='Identificator URL (slug)')
    title = models.CharField(max_length=180, verbose_name='Grad / Titlu Profesional')
    specialty = models.CharField(max_length=200, verbose_name='Specialitate Medicală')
    department = models.ForeignKey(
        Department,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='doctors',
        verbose_name='Secție / Cabinet Arondat',
    )
    department_code = models.CharField(
        max_length=100,
        blank=True,
        verbose_name='Cod / Referință Secție (opțional)',
    )
    schedule = models.TextField(verbose_name='Program Consultații')
    room = models.CharField(max_length=150, blank=True, verbose_name='Cabinet / Locație')
    bio = models.TextField(blank=True, verbose_name='Competențe și Biografie')
    photo = models.ImageField(
        upload_to='doctors/',
        blank=True,
        null=True,
        validators=[validate_image_file],
        verbose_name='Fotografie (opțional)',
    )
    is_head = models.BooleanField(default=False, db_index=True, verbose_name='Medic Șef / Coordonator')
    is_active = models.BooleanField(default=True, db_index=True, verbose_name='Activ')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Medic'
        verbose_name_plural = 'Medici & Personal Medical'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f'{self.name} ({self.specialty})'

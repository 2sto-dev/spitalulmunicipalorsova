"""Scalable department categories, hospital departments, and clinical services."""

from django.db import models
from django.utils.text import slugify
from apps.core.models import TimeStampedModel


class DepartmentCategory(models.Model):
    """Dynamic grouping of medical departments and clinics (e.g. Ambulatoriu, Spitalizare)."""

    slug = models.SlugField(unique=True, max_length=60, verbose_name='Identificator (slug)')
    name = models.CharField(max_length=120, verbose_name='Denumire Categorie')
    filter_label = models.CharField(max_length=140, verbose_name='Etichetă Filtru UI')
    badge_label = models.CharField(max_length=40, blank=True, verbose_name='Text Badge Card (opțional)')
    badge_variant = models.CharField(
        max_length=30,
        default='spitalizare',
        help_text='urgenta, spitalizare, ambulatoriu, suport',
        verbose_name='Stil Culoare Badge',
    )
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Categorie Secție'
        verbose_name_plural = 'Categorii Secții'

    def __str__(self) -> str:
        return self.name


class Department(TimeStampedModel):
    """Hospital ward, emergency unit, outpatient clinic, or support laboratory."""

    name = models.CharField(max_length=200, verbose_name='Denumire Secție / Cabinet')
    slug = models.SlugField(unique=True, max_length=120, verbose_name='Identificator URL (slug)')
    category = models.ForeignKey(
        DepartmentCategory,
        on_delete=models.PROTECT,
        related_name='departments',
        verbose_name='Categorie',
    )
    description = models.TextField(verbose_name='Descriere secție și activitate')
    location = models.CharField(max_length=140, verbose_name='Locație (ex: Etaj 1, Parter)')
    phone_extension = models.CharField(max_length=80, blank=True, verbose_name='Telefon / Interior')
    head_doctor_label = models.CharField(max_length=180, blank=True, verbose_name='Medic Șef / Coordonator')
    icon_name = models.CharField(max_length=50, default='Stethoscope', verbose_name='Iconiță Lucide')
    schema_specialty = models.CharField(
        max_length=80,
        blank=True,
        verbose_name='Specialitate Schema.org (ex: Emergency, Cardiology)',
    )
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, db_index=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Secție / Cabinet'
        verbose_name_plural = 'Secții & Cabinete Medicale'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.name


class DepartmentService(models.Model):
    """Individual medical service or procedure offered within a department."""

    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name='services',
        verbose_name='Secție',
    )
    name = models.CharField(max_length=250, verbose_name='Serviciu / Procedură Medicală')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Serviciu Medical'
        verbose_name_plural = 'Servicii Medicale'

    def __str__(self) -> str:
        return self.name

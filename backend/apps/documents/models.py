"""Dynamic categories and searchable archive of official hospital PDFs."""

from pathlib import Path
from django.db import models
from django.utils.text import slugify
from apps.core.models import TimeStampedModel
from apps.core.validators import format_file_size, validate_document_file


class DocumentCategory(models.Model):
    """Dynamic document classification configurable from Django Admin."""

    COLOR_CHOICES = [
        ('amber', 'Chihlimbar (Meniuri)'),
        ('blue', 'Albastru (Declarații Avere)'),
        ('purple', 'Mov (Gărzi Medici)'),
        ('emerald', 'Verde (Consum Medicamente)'),
        ('teal', 'Teal (Tarife Medicale)'),
        ('slate', 'Gri Instituțional (Concursuri / Diverse)'),
    ]

    slug = models.SlugField(unique=True, max_length=60, verbose_name='Cod Categorie (slug)')
    name = models.CharField(max_length=140, verbose_name='Denumire Categorie')
    badge_color = models.CharField(max_length=20, choices=COLOR_CHOICES, default='slate', verbose_name='Culoare Badge')
    description = models.TextField(blank=True, verbose_name='Descriere')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, db_index=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Categorie Documente'
        verbose_name_plural = 'Categorii Documente'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.name


class OfficialDocument(TimeStampedModel):
    """Official PDF / document hosted locally on the backend media storage."""

    external_id = models.CharField(
        max_length=80,
        blank=True,
        db_index=True,
        verbose_name='ID Extern / Migrare',
    )
    title = models.CharField(max_length=350, db_index=True, verbose_name='Titlu Document')
    category = models.ForeignKey(
        DocumentCategory,
        on_delete=models.PROTECT,
        related_name='documents',
        verbose_name='Categorie',
    )
    year = models.PositiveIntegerField(db_index=True, verbose_name='Anul Documentului')
    month = models.CharField(max_length=30, blank=True, verbose_name='Luna (opțional)')
    date_published = models.DateField(null=True, blank=True, verbose_name='Data Publicării')
    file = models.FileField(
        upload_to='documents/%Y/',
        validators=[validate_document_file],
        verbose_name='Fișier Oficial (PDF)',
    )
    original_filename = models.CharField(max_length=300, blank=True, db_index=True, verbose_name='Nume Fișier')
    file_size_bytes = models.BigIntegerField(default=0, verbose_name='Dimensiune (bytes)')
    file_size_display = models.CharField(max_length=40, blank=True, verbose_name='Dimensiune Afișată')
    description = models.TextField(blank=True, verbose_name='Descriere / Note')
    is_active = models.BooleanField(default=True, db_index=True, verbose_name='Publicat')

    class Meta:
        ordering = ['-year', '-created_at', 'title']
        indexes = [
            models.Index(fields=['year', 'category']),
            models.Index(fields=['is_active', '-year']),
        ]
        verbose_name = 'Document Oficial'
        verbose_name_plural = 'Documente Oficiale & Arhivă'

    def save(self, *args, **kwargs):
        if self.file:
            if not self.original_filename:
                self.original_filename = Path(self.file.name).name
            try:
                size = self.file.size
            except (OSError, ValueError):
                size = self.file_size_bytes or 0
            if size:
                self.file_size_bytes = size
                self.file_size_display = format_file_size(size)
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f'{self.title} ({self.year})'

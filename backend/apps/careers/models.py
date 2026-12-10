"""Job vacancies and recruitment contest announcements models."""

from django.db import models
from django.utils.text import slugify
from apps.core.models import TimeStampedModel
from apps.core.validators import validate_document_file
from apps.departments.models import Department
from apps.documents.models import OfficialDocument


class CareerPost(TimeStampedModel):
    """Hospital job posting / recruitment competition."""

    STATUS_CHOICES = [
        ('activ', 'Înscrieri Active'),
        ('in_desfasurare', 'În Desfășurare'),
        ('finalizat', 'Finalizat'),
    ]

    title = models.CharField(max_length=280, verbose_name='Titlu Concurs / Post')
    slug = models.SlugField(unique=True, max_length=160, verbose_name='Identificator (slug)')
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='activ',
        db_index=True,
        verbose_name='Status Concurs',
    )
    publication_date = models.DateField(verbose_name='Data Publicării')
    deadline_date = models.DateField(verbose_name='Termen Limită Depunere')
    department = models.ForeignKey(
        Department,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='career_posts',
        verbose_name='Secție Asociată (opțional)',
    )
    department_name = models.CharField(
        max_length=160,
        blank=True,
        verbose_name='Denumire Secție / Compartiment (afișată)',
    )
    description = models.TextField(verbose_name='Descriere Post și Cerințe')
    submission_note = models.CharField(
        max_length=250,
        default='Dosarele se depun la secretariatul spitalului conform metodologiei.',
        verbose_name='Notă Depunere Dosare',
    )
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, db_index=True, verbose_name='Publicat')

    class Meta:
        ordering = ['order', '-publication_date']
        verbose_name = 'Anunț Concurs'
        verbose_name_plural = 'Concursuri & Carieră'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:150]
        if not self.department_name and self.department:
            self.department_name = self.department.name
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.title


class CareerAttachment(models.Model):
    """Downloadable document attached to a job posting (uploaded file or linked OfficialDocument)."""

    career = models.ForeignKey(
        CareerPost,
        on_delete=models.CASCADE,
        related_name='attachments',
        verbose_name='Concurs',
    )
    name = models.CharField(max_length=200, verbose_name='Denumire Fișier / Etapă')
    file = models.FileField(
        upload_to='careers/%Y/',
        blank=True,
        null=True,
        validators=[validate_document_file],
        verbose_name='Încărcare Fișier Nou (PDF)',
    )
    document = models.ForeignKey(
        OfficialDocument,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='career_attachments',
        verbose_name='Sau Document Oficial Existent',
    )
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Document Concurs'
        verbose_name_plural = 'Documente Concurs'

    def __str__(self) -> str:
        return self.name

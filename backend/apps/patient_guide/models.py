"""Dynamic patient guide items and CPU emergency triage levels."""

from django.db import models


class TriageLevel(models.Model):
    """Emergency triage color protocol displayed in the CPU Emergency Banner."""

    VARIANT_CHOICES = [
        ('red', 'Roșu (Resuscitare / Critic)'),
        ('amber', 'Galben (Urgent)'),
        ('emerald', 'Verde (Urgență Relativă)'),
    ]

    title = models.CharField(max_length=140, verbose_name='Titlu Cod Triaj')
    subtitle = models.CharField(max_length=220, verbose_name='Descriere / Timp Preluare')
    color_variant = models.CharField(max_length=20, choices=VARIANT_CHOICES, default='red', verbose_name='Culoare')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Nivel Triaj CPU'
        verbose_name_plural = 'Niveluri Triaj CPU'

    def __str__(self) -> str:
        return self.title


class PatientInfoItem(models.Model):
    """Dynamic checklist entries for Hospital Admission Requirements and Patient Rights."""

    SECTION_CHOICES = [
        ('admission_doc', 'Documente Necesare Internare'),
        ('patient_right', 'Drepturile Pacientului'),
    ]

    section = models.CharField(max_length=30, choices=SECTION_CHOICES, db_index=True, verbose_name='Secțiune Ghid')
    highlight_prefix = models.CharField(
        max_length=120,
        blank=True,
        verbose_name='Text Îngroșat (opțional, la început)',
    )
    content = models.TextField(verbose_name='Conținut Text')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        ordering = ['section', 'order', 'id']
        verbose_name = 'Element Ghid Pacient'
        verbose_name_plural = 'Elemente Ghid Pacient'

    def __str__(self) -> str:
        prefix = f'{self.highlight_prefix} ' if self.highlight_prefix else ''
        return f'[{self.get_section_display()}] {prefix}{self.content[:50]}'

"""Patient satisfaction survey and direct secretariat contact submissions."""

from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from apps.core.models import TimeStampedModel
from apps.departments.models import Department


class PatientFeedback(TimeStampedModel):
    """Patient satisfaction survey and Ethics Council feedback submission."""

    PATIENT_TYPE_CHOICES = [
        ('internat', 'Pacient spitalizat'),
        ('ambulatoriu', 'Pacient în ambulatoriu / consultație'),
        ('apartinator', 'Aparținător / Vizitator'),
    ]

    patient_type = models.CharField(
        max_length=20,
        choices=PATIENT_TYPE_CHOICES,
        default='internat',
        verbose_name='Statut Pacient',
    )
    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        verbose_name='Grad Satisfacție (1-5)',
    )
    department = models.ForeignKey(
        Department,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='feedbacks',
        verbose_name='Secție Vizată (opțional)',
    )
    comment = models.TextField(verbose_name='Sugestii sau Sesizări')
    contact_email = models.EmailField(blank=True, verbose_name='Email Contact (opțional)')
    is_reviewed = models.BooleanField(default=False, db_index=True, verbose_name='Verificat de Consiliul Etic')
    admin_notes = models.TextField(blank=True, verbose_name='Observații Interne')

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Chestionar / Sesizare Pacient'
        verbose_name_plural = 'Chestionare & Sesizări Pacienți'

    def __str__(self) -> str:
        return f'{self.get_patient_type_display()} • {self.rating}★ ({self.created_at:%d.%m.%Y})'


class ContactMessage(TimeStampedModel):
    """Direct contact inquiry sent to the hospital secretariat."""

    full_name = models.CharField(max_length=150, verbose_name='Nume și Prenume')
    email = models.EmailField(verbose_name='Adresă Email')
    phone = models.CharField(max_length=30, blank=True, verbose_name='Telefon')
    subject = models.CharField(max_length=200, verbose_name='Subiect')
    message = models.TextField(verbose_name='Mesaj')
    is_resolved = models.BooleanField(default=False, db_index=True, verbose_name='Soluționat')

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Mesaj Contact'
        verbose_name_plural = 'Mesaje Contact Secretariat'

    def __str__(self) -> str:
        return f'{self.subject} — {self.full_name}'

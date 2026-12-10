"""Core hospital profile, hero statistics, and dynamic institutional links."""

from django.db import models
from apps.core.validators import validate_image_file


class TimeStampedModel(models.Model):
    """Abstract base model adding creation and update timestamps."""

    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Creat la')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Actualizat la')

    class Meta:
        abstract = True


class HospitalProfile(TimeStampedModel):
    """Dynamic institutional configuration replacing hardcoded hospital data."""

    name = models.CharField(max_length=200, verbose_name='Denumire Spital')
    short_name = models.CharField(max_length=120, default='Spitalul Orșova', verbose_name='Denumire Scurtă')
    accreditation_badge = models.CharField(
        max_length=180,
        verbose_name='Badge Acreditare Header',
        help_text='Ex: Unitate acreditată ANMCS • Jud. Mehedinți',
    )
    category_label = models.CharField(max_length=200, verbose_name='Categorie Acreditare')

    # Hero Content
    hero_badge = models.CharField(max_length=200, verbose_name='Etichetă Hero')
    hero_title_prefix = models.CharField(max_length=200, verbose_name='Titlu Hero (partea principală)')
    hero_title_highlight = models.CharField(max_length=120, verbose_name='Titlu Hero (accentuat)')
    hero_subtitle = models.TextField(verbose_name='Subtitlu Hero')

    # Emergency CPU Copy
    emergency_section_title = models.CharField(max_length=220, verbose_name='Titlu Secțiune Urgențe (CPU)')
    emergency_section_description = models.TextField(verbose_name='Descriere Secțiune Urgențe (CPU)')
    national_emergency_number = models.CharField(max_length=20, default='112', verbose_name='Număr Național Urgențe')

    # Address & Geo
    address = models.CharField(max_length=300, verbose_name='Adresă Completă')
    short_address = models.CharField(max_length=180, verbose_name='Adresă Scurtă TopBar')
    street_address = models.CharField(max_length=200, verbose_name='Stradă și Număr')
    city = models.CharField(max_length=100, default='Orșova', verbose_name='Localitate')
    county = models.CharField(max_length=100, default='Mehedinți', verbose_name='Județ')
    postal_code = models.CharField(max_length=20, default='225200', verbose_name='Cod Poștal')
    latitude = models.DecimalField(max_digits=8, decimal_places=5, default=44.72140, verbose_name='Latitudine')
    longitude = models.DecimalField(max_digits=8, decimal_places=5, default=22.39580, verbose_name='Longitudine')

    # Contact & Schedule
    phone_primary = models.CharField(max_length=40, verbose_name='Telefon Principal / CPU')
    phone_secondary = models.CharField(max_length=40, blank=True, verbose_name='Telefon Secundar')
    fax = models.CharField(max_length=40, blank=True, verbose_name='Fax')
    email = models.EmailField(verbose_name='Email Oficial')
    schedule_cpu_summary = models.CharField(max_length=200, verbose_name='Orar Rezumat TopBar')
    schedule_hospital = models.CharField(max_length=120, verbose_name='Orar Spitalizare & CPU')
    schedule_ambulatory = models.CharField(max_length=120, verbose_name='Orar Ambulatoriu')

    # Patient Guide Visiting Hours & Intro
    visiting_hours_weekday = models.CharField(max_length=120, verbose_name='Program Vizită Luni-Vineri')
    visiting_hours_weekend = models.CharField(max_length=120, verbose_name='Program Vizită Weekend')
    visiting_hours_note = models.CharField(max_length=250, verbose_name='Notă Acces ATI/CPU')
    patient_rights_intro = models.TextField(verbose_name='Introducere Drepturile Pacientului')

    # Capacity & Legal
    capacity_summary = models.CharField(max_length=180, verbose_name='Capacitate Paturi')
    catchment_area = models.TextField(verbose_name='Zonă Deservită')
    footer_about = models.TextField(verbose_name='Descriere Footer')
    copyright_holder = models.CharField(max_length=200, verbose_name='Deținător Drepturi Autor')

    # Official Visual Assets
    logo_image = models.ImageField(
        upload_to='branding/',
        blank=True,
        null=True,
        validators=[validate_image_file],
        verbose_name='Siglă Oficială',
    )
    hero_image = models.ImageField(
        upload_to='branding/',
        blank=True,
        null=True,
        validators=[validate_image_file],
        verbose_name='Imagine Fundal Hero',
    )
    accreditation_image = models.ImageField(
        upload_to='branding/',
        blank=True,
        null=True,
        validators=[validate_image_file],
        verbose_name='Siglă Acreditare ANMCS',
    )
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        verbose_name = 'Profil Spital & Configurare'
        verbose_name_plural = 'Profil Spital & Configurare'

    def __str__(self) -> str:
        return self.name

    @classmethod
    def get_active(cls):
        """Return the active hospital profile instance or None."""
        return cls.objects.filter(is_active=True).order_by('-updated_at').first()


class HeroStat(models.Model):
    """Dynamic statistics card displayed inside the Hero section."""

    ACCENT_CHOICES = [
        ('teal', 'Teal Medical'),
        ('emergency', 'Roșu Urgențe'),
    ]

    profile = models.ForeignKey(
        HospitalProfile,
        on_delete=models.CASCADE,
        related_name='hero_stats',
        verbose_name='Profil Spital',
    )
    value = models.CharField(max_length=40, verbose_name='Valoare afișată (ex: 120, 24 / 7)')
    label = models.CharField(max_length=100, verbose_name='Etichetă')
    icon_name = models.CharField(max_length=50, default='Activity', verbose_name='Iconiță Lucide')
    accent_variant = models.CharField(max_length=20, choices=ACCENT_CHOICES, default='teal', verbose_name='Culoare')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Statistică Hero'
        verbose_name_plural = 'Statistici Hero'

    def __str__(self) -> str:
        return f'{self.value} — {self.label}'


class InstitutionalLink(models.Model):
    """Configurable navigation, patient, and partner links for Header & Footer."""

    SECTION_CHOICES = [
        ('footer_patients', 'Footer — Informații Pacienți'),
        ('footer_partners', 'Footer — Link-uri Utile & Parteneri'),
    ]

    section = models.CharField(max_length=40, choices=SECTION_CHOICES, db_index=True, verbose_name='Secțiune')
    label = models.CharField(max_length=160, verbose_name='Text Link')
    url = models.CharField(max_length=300, verbose_name='URL sau ancoră (ex: #medici, https://ms.ro)')
    is_external = models.BooleanField(default=False, verbose_name='Link extern (tab nou)')
    order = models.PositiveIntegerField(default=0, verbose_name='Ordine')
    is_active = models.BooleanField(default=True, verbose_name='Activ')

    class Meta:
        ordering = ['section', 'order', 'id']
        verbose_name = 'Link Instituțional'
        verbose_name_plural = 'Link-uri Instituționale'

    def __str__(self) -> str:
        return f'[{self.get_section_display()}] {self.label}'

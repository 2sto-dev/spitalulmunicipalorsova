"""Idempotent management command to seed the Django database from migrated assets."""

import json
import os
import shutil
from datetime import date
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.careers.models import CareerAttachment, CareerPost
from apps.core.models import HeroStat, HospitalProfile, InstitutionalLink
from apps.core.validators import format_file_size
from apps.departments.models import Department, DepartmentCategory, DepartmentService
from apps.doctors.models import Doctor
from apps.documents.models import DocumentCategory, OfficialDocument
from apps.gallery.models import GalleryCategory, GalleryPhoto
from apps.patient_guide.models import PatientInfoItem, TriageLevel


def _mirror_asset_to_media(src_path: Path, media_rel_path: str) -> str:
    """Link or copy an existing asset into MEDIA_ROOT without duplicating disk space on NTFS."""
    dest_path = Path(settings.MEDIA_ROOT) / media_rel_path
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    if src_path.exists() and not dest_path.exists():
        try:
            os.link(src_path, dest_path)
        except OSError:
            shutil.copy2(src_path, dest_path)
    return media_rel_path.replace('\\', '/')


class Command(BaseCommand):
    help = 'Importă datele inițiale (profil spital, secții, medici, galerie, concursuri și 1.239 PDF-uri) în Django.'

    def handle(self, *args, **options):
        workspace_root = Path(settings.BASE_DIR).parent
        frontend_public = workspace_root / 'frontend' / 'public'
        docs_json_path = workspace_root / 'frontend' / 'src' / 'data' / 'downloadedDocuments.json'

        with transaction.atomic():
            profile = self._seed_hospital_profile(frontend_public)
            self._seed_institutional_links()
            self._seed_triage_and_patient_guide()
            departments_by_slug = self._seed_departments()
            self._seed_doctors(departments_by_slug)
            self._seed_gallery(frontend_public)
            self._seed_documents(docs_json_path, frontend_public)
            self._seed_careers(departments_by_slug)

        self.stdout.write(self.style.SUCCESS(
            f'Seed finalizat cu succes! Profil: {profile.name} | '
            f'Secții: {Department.objects.count()} | '
            f'Medici: {Doctor.objects.count()} | '
            f'Galerie: {GalleryPhoto.objects.count()} | '
            f'Documente: {OfficialDocument.objects.count()} | '
            f'Concursuri: {CareerPost.objects.count()}'
        ))

    def _seed_hospital_profile(self, frontend_public: Path) -> HospitalProfile:
        logo_rel = _mirror_asset_to_media(frontend_public / 'images' / 'sigla-spital.png', 'branding/sigla-spital.png')
        hero_rel = _mirror_asset_to_media(frontend_public / 'images' / 'hero-spital-orsova.jpg', 'branding/hero-spital-orsova.jpg')
        accred_rel = _mirror_asset_to_media(frontend_public / 'images' / 'acreditare-anmcs.png', 'branding/acreditare-anmcs.png')

        profile, _ = HospitalProfile.objects.update_or_create(
            short_name='Spitalul Municipal Orșova',
            defaults={
                'name': 'Spitalul Municipal Orșova',
                'accreditation_badge': 'Unitate acreditată ANMCS • Jud. Mehedinți',
                'category_label': 'Spital de categoria a IV-a (acreditat ANMCS)',
                'hero_badge': 'Unitate Sanitară Publică Acreditată • Categoria a IV-a',
                'hero_title_prefix': 'Îngrijire Medicală de Excelență la ',
                'hero_title_highlight': 'Porțile de Fier',
                'hero_subtitle': (
                    'Spitalul Municipal Orșova asigură asistență spitalicească continuă, '
                    'investigații moderne în ambulatoriul de specialitate și intervenție promptă 24/7 '
                    'prin Compartimentul Primiri Urgențe (CPU).'
                ),
                'emergency_section_title': 'Compartiment Primiri Urgențe (CPU) Orșova',
                'emergency_section_description': (
                    'Dacă vă confruntați cu o urgență medicală majoră (dureri toracice acute, '
                    'traumatisme severe, dificultăți respiratorii, pierderi de cunoștință), apelați '
                    'imediat 112 sau prezentați-vă direct la CPU, parterul Spitalului Municipal Orșova.'
                ),
                'national_emergency_number': '112',
                'address': 'Bulevardul Porțile de Fier, nr. 34, Orșova, județul Mehedinți, cod 225200',
                'short_address': 'B-dul Porțile de Fier nr. 34, Orșova',
                'street_address': 'Bulevardul Porțile de Fier, nr. 34',
                'city': 'Orșova',
                'county': 'Mehedinți',
                'postal_code': '225200',
                'latitude': 44.72140,
                'longitude': 22.39580,
                'phone_primary': '0252 361 908',
                'phone_secondary': '0252 361 909',
                'fax': '0252 360 623',
                'email': 'spitalulorsova@gmail.com',
                'schedule_cpu_summary': 'CPU: Non-stop (24/7) | Ambulatoriu: 07:00 - 15:00',
                'schedule_hospital': 'Permanent (24/7)',
                'schedule_ambulatory': 'Luni - Vineri: 07:00 - 15:00',
                'visiting_hours_weekday': '15:00 - 17:00',
                'visiting_hours_weekend': '13:00 - 17:00',
                'visiting_hours_note': '* În secțiile ATI și CPU accesul se face doar cu aprobarea medicului de gardă.',
                'patient_rights_intro': (
                    'Conform Legii drepturilor pacientului nr. 46/2003, pacienții beneficiază de '
                    'respect, demnitate și transparență terapeutică.'
                ),
                'capacity_summary': 'Aproximativ 120 de paturi',
                'catchment_area': (
                    'Deservește peste 40.000 de locuitori din Mehedinți și Caraș-Severin '
                    '(Orșova, Cazanele Dunării, Băile Herculane și comunele limitrofe)'
                ),
                'footer_about': (
                    'Unitate sanitară publică cu paturi de categoria a IV-a, acreditată ANMCS, '
                    'ce asigură îngrijiri de înaltă calitate pentru pacienții din Orșova, Mehedinți și Caraș-Severin.'
                ),
                'copyright_holder': 'Spitalul Municipal Orșova',
                'logo_image': logo_rel,
                'hero_image': hero_rel,
                'accreditation_image': accred_rel,
                'is_active': True,
            },
        )

        hero_stats = [
            ('120', 'Paturi Spitalizare', 'Activity', 'teal', 1),
            ('14+', 'Secții & Cabinete', 'HeartPulse', 'teal', 2),
            ('24 / 7', 'Gărzi & Urgențe CPU', 'Siren', 'emergency', 3),
            ('40.000+', 'Locuitori Deserviți', 'Users', 'teal', 4),
        ]
        for value, label, icon_name, accent, order in hero_stats:
            HeroStat.objects.update_or_create(
                profile=profile,
                label=label,
                defaults={
                    'value': value,
                    'icon_name': icon_name,
                    'accent_variant': accent,
                    'order': order,
                    'is_active': True,
                },
            )
        return profile

    def _seed_institutional_links(self) -> None:
        links = [
            ('footer_patients', 'Ambulatoriu de Specialitate', '#sectii', False, 1),
            ('footer_patients', 'Lista Medici & Orare Consultații', '#medici', False, 2),
            ('footer_patients', 'Grafic Gărzi Lunare', '#documente', False, 3),
            ('footer_patients', 'Meniul Săptămânal Pacienți', '#documente', False, 4),
            ('footer_patients', 'Rapoarte Consum Medicamente', '#documente', False, 5),
            ('footer_patients', 'Condiții de Internare & Acte', '#pacienti', False, 6),
            ('footer_patients', 'Concursuri de Angajare (Carieră)', '#concursuri', False, 7),
            ('footer_partners', 'Ministerul Sănătății', 'https://ms.ro', True, 1),
            ('footer_partners', 'Casa Națională de Asigurări (CNAS)', 'https://cnas.ro', True, 2),
            ('footer_partners', 'DSP Mehedinți', 'https://dspmh.ro', True, 3),
            ('footer_partners', 'ANMCS (Acreditare Spitale)', 'https://anmcs.gov.ro', True, 4),
            ('footer_partners', 'Declarații de Avere și Interese', '#documente', False, 5),
            ('footer_partners', 'Informații de Interes Public (Legea 544/2001)', '#documente', False, 6),
        ]
        for section, label, url, is_external, order in links:
            InstitutionalLink.objects.update_or_create(
                section=section,
                label=label,
                defaults={'url': url, 'is_external': is_external, 'order': order, 'is_active': True},
            )

    def _seed_triage_and_patient_guide(self) -> None:
        triage_data = [
            ('Cod Roșu (Resuscitare)', 'Preluare imediată (0 minute)', 'red', 1),
            ('Cod Galben (Critic / Urgent)', 'Timp maxim preluare: 15 minute', 'amber', 2),
            ('Cod Verde (Urgență Relativă)', 'Evaluare conform fluxului de triaj', 'emerald', 3),
        ]
        for title, subtitle, color, order in triage_data:
            TriageLevel.objects.update_or_create(
                title=title,
                defaults={'subtitle': subtitle, 'color_variant': color, 'order': order, 'is_active': True},
            )

        info_items = [
            ('admission_doc', 'Bilet de trimitere', 'de la medicul de familie sau medicul specialist din ambulatoriu.', 1),
            ('admission_doc', 'Cardul Național de Sănătate', 'activat sau adeverință înlocuitoare.', 2),
            ('admission_doc', 'Actul de identitate', '(C.I. / Pașaport / Certificat de naștere pentru minori).', 3),
            ('admission_doc', 'Dovada calității de asigurat:', 'cupon de pensie, adeverință de salariat sau adeverință de elev/student.', 4),
            ('admission_doc', '', 'Dosar medical cu investigațiile medicale anterioare recente (dacă există).', 5),
            ('patient_right', '', 'Dreptul la informație medicală clară, diagnostic și opțiuni de tratament.', 1),
            ('patient_right', '', 'Confidențialitatea strictă a tuturor datelor medicale și a identității.', 2),
            ('patient_right', '', 'Consimțământul informat scris înaintea oricărei intervenții.', 3),
        ]
        for section, prefix, content, order in info_items:
            PatientInfoItem.objects.update_or_create(
                section=section,
                order=order,
                defaults={'highlight_prefix': prefix, 'content': content, 'is_active': True},
            )

    def _seed_departments(self) -> dict[str, Department]:
        categories_data = [
            ('ambulatoriu', 'Ambulatoriu', 'Ambulatoriu Integrat (Consultații)', 'Ambulatoriu', 'ambulatoriu', 1),
            ('spitalizare', 'Spitalizare', 'Spitalizare & Urgență CPU', 'Spitalizare', 'spitalizare', 2),
            ('suport', 'Suport Clinic', 'Laborator, Radiologie & Farmacie', 'Suport', 'suport', 3),
            ('urgenta', 'Urgențe CPU', 'Urgențe Non-Stop CPU', 'Non-Stop', 'urgenta', 4),
        ]
        cat_map = {}
        for slug, name, filter_label, badge_label, badge_variant, order in categories_data:
            cat, _ = DepartmentCategory.objects.update_or_create(
                slug=slug,
                defaults={
                    'name': name,
                    'filter_label': filter_label,
                    'badge_label': badge_label,
                    'badge_variant': badge_variant,
                    'order': order,
                    'is_active': True,
                },
            )
            cat_map[slug] = cat

        departments_seed = [
            {
                'slug': 'compartiment-primiri-urgente',
                'name': 'Compartiment Primiri Urgențe (CPU)',
                'category': 'urgenta',
                'description': 'Asigură asistență medicală de urgență prespitalicească și triaj 24 de ore din 24, 7 zile din 7, pentru urgențe medicale, traumatologice și chirurgicale.',
                'location': 'Parter, intrare dedicată ambulanțe și urgențe',
                'phone_extension': '0252 361 908 int. CPU',
                'head_doctor_label': 'Medic Șef Linie Gardă Urgențe',
                'icon_name': 'Siren',
                'schema_specialty': 'Emergency',
                'services': [
                    'Triaj epidemiologic și medical computerizat',
                    'Resuscitare cardio-respiratorie avansată',
                    'Stabilizarea pacienților critici',
                    'Tratamentul urgențelor hipertensive, coronariene și traumatice',
                    'Efectuare EKG de urgență, analize rapide POCT, radiologie de urgență',
                ],
            },
            {
                'slug': 'medicina-interna',
                'name': 'Secția Medicină Internă',
                'category': 'spitalizare',
                'description': 'Diagnosticarea și tratarea afecțiunilor complexe ale organelor interne: cardiovasculare, pulmonare, digestive, renale și metabolice.',
                'location': 'Etaj 1',
                'phone_extension': 'Interior 104',
                'head_doctor_label': 'Dr. Cozaru Nicolae – medic șef secție',
                'icon_name': 'Activity',
                'schema_specialty': 'InternalMedicine',
                'services': [
                    'Spitalizare continuă și spitalizare de zi',
                    'Ecografie abdominală generală',
                    'Monitorizare tensiune arterială și glicemie',
                    'Investigarea și conduita sindromului anemic și febrei prelungite',
                    'Tratamentul decompensărilor cardiace și pulmonare cronice',
                ],
            },
            {
                'slug': 'chirurgie-generala',
                'name': 'Secția Chirurgie Generală',
                'category': 'spitalizare',
                'description': 'Efectuarea intervențiilor chirurgicale clasice și laparoscopice, îngrijiri pre și post-operatorii și chirurgie de ambulatoriu.',
                'location': 'Etaj 2',
                'phone_extension': 'Interior 205',
                'head_doctor_label': 'Dr. Morariu Paul – medic primar chirurgie generală',
                'icon_name': 'Stethoscope',
                'schema_specialty': 'Surgery',
                'services': [
                    'Intervenții chirurgicale digestive (apendicite, colecistite, hernii)',
                    'Chirurgie laparoscopică minim invazivă',
                    'Chirurgie mică și traumatologică de urgență',
                    'Îngrijire și toaletare plăgi, escare, arsuri',
                    'Puncții biopsice și excizii tumori de părți moi',
                ],
            },
            {
                'slug': 'pediatrie',
                'name': 'Secția Pediatrie',
                'category': 'spitalizare',
                'description': 'Îngrijire medicală cu atenție și căldură pentru nou-născuți, copii și adolescenți până la 18 ani, într-un mediu adaptat celor mici.',
                'location': 'Etaj 3',
                'phone_extension': 'Interior 302',
                'head_doctor_label': 'Dr. Gherghinoiu-Puiulescu Diana Adina – medic specialist pediatru',
                'icon_name': 'Baby',
                'schema_specialty': 'Pediatric',
                'services': [
                    'Tratamentul infecțiilor respiratorii acute și digestive',
                    'Supravegherea dezvoltării psiho-somatice a copilului',
                    'Spitalizare mamă-copil în condiții optime',
                    'Aerosoloterapie și terapie de reechilibrare hidroelectrolitică',
                    'Consultații de specialitate și monitorizare febră',
                ],
            },
            {
                'slug': 'obstetrica-ginecologie',
                'name': 'Secția Obstetrică - Ginecologie',
                'category': 'spitalizare',
                'description': 'Asistență prenatală, nașteri sigure, diagnostic precoce și tratament pentru afecțiunile aparatului reproducător feminin.',
                'location': 'Etaj 2',
                'phone_extension': 'Interior 208',
                'head_doctor_label': 'Dr. Căpățână Carolina – medic specialist',
                'icon_name': 'Heart',
                'schema_specialty': 'Obstetric',
                'services': [
                    'Urmărirea sarcinii și ecografii morfologice fetale',
                    'Asistență la naștere și monitorizare cardiotocografică',
                    'Intervenții chirurgicale ginecologice',
                    'Screening Babeș-Papanicolau și biopsii col',
                    'Consiliere contracepție și sănătatea reproducerii',
                ],
            },
            {
                'slug': 'anestezie-terapie-intensiva',
                'name': 'Anestezie și Terapie Intensivă (ATI)',
                'category': 'spitalizare',
                'description': 'Suport vital avansat pentru pacienții în stare critică și asigurarea narcozei / analgeziei în intervențiile chirurgicale.',
                'location': 'Etaj 2 (adiacent Blocului Operator)',
                'phone_extension': 'Interior 215',
                'head_doctor_label': 'Medic Șef ATI',
                'icon_name': 'HeartPulse',
                'schema_specialty': 'Anesthesia',
                'services': [
                    'Anestezie generală, spinală și regională',
                    'Ventilație mecanică invazivă și non-invazivă',
                    'Monitorizare hemodinamică avansată continuă',
                    'Managementul durerii postoperatorii',
                    'Terapie transfuzională și nutriție parenterală',
                ],
            },
            {
                'slug': 'cardiologie',
                'name': 'Cabinet Cardiologie (Ambulatoriu)',
                'category': 'ambulatoriu',
                'description': 'Prevenție, diagnostic și management terapeutic pentru boli cardiace ischemice, hipertensiune, aritmii și insuficiență cardiacă.',
                'location': 'Ambulatoriu Integrat, Etaj 1',
                'phone_extension': 'Interior 112',
                'head_doctor_label': 'Dr. Cozaru Nicolae & Dr. Stoian Sabina',
                'icon_name': 'Activity',
                'schema_specialty': 'Cardiovascular',
                'services': [
                    'Consultație cardiologică clinică',
                    'Electrocardiogramă (EKG) cu 12 derivații și interpretare',
                    'Ecocardiografie Doppler transtoracică',
                    'Monitorizare Holter TA și Holter EKG',
                    'Ajustarea tratamentului anticoagulant și antihipertensiv',
                ],
            },
            {
                'slug': 'oftalmologie',
                'name': 'Cabinet Oftalmologie (Ambulatoriu)',
                'category': 'ambulatoriu',
                'description': 'Determinarea acuității vizuale, măsurarea tensiunii oculare și tratamentul afecțiunilor polului anterior și posterior.',
                'location': 'Ambulatoriu Integrat, Parter',
                'phone_extension': 'Interior 118',
                'head_doctor_label': 'Dr. Iacob Cristian Mihai – medic primar',
                'icon_name': 'Eye',
                'schema_specialty': 'Ophthalmologic',
                'services': [
                    'Autorefractometrie computerizată și prescripție ochelari',
                    'Biomicroscopie pol anterior și fund de ochi',
                    'Tonometrie non-contact (presiune intraoculară)',
                    'Extracție corpi străini corneeni / conjunctivali',
                    'Tratamentul glaucomului și cataractei',
                ],
            },
            {
                'slug': 'orl',
                'name': 'Cabinet O.R.L. (Ambulatoriu)',
                'category': 'ambulatoriu',
                'description': 'Diagnostic și tratament pentru afecțiunile urechii, nasului, gâtului și căilor respiratorii superioare.',
                'location': 'Ambulatoriu Integrat, Parter',
                'phone_extension': 'Interior 120',
                'head_doctor_label': 'Dr. Grecu Anca Ștefania – medic specialist',
                'icon_name': 'Ear',
                'schema_specialty': 'Otolaryngologic',
                'services': [
                    'Otoscopie, rinoscopie și laringoscopie',
                    'Audiometrie tonală',
                    'Aspirare secreții și spălături auriculare',
                    'Tamponament nazal hemostatic',
                    'Tratamentul sinuzitelor, otitelor și laringitelor',
                ],
            },
            {
                'slug': 'ortopedie-traumatologie',
                'name': 'Cabinet Ortopedie - Traumatologie (Ambulatoriu)',
                'category': 'ambulatoriu',
                'description': 'Tratarea traumatismelor osoase și articulare, imobilizări, luxații, entorse și artroze.',
                'location': 'Ambulatoriu Integrat, Parter',
                'phone_extension': 'Interior 122',
                'head_doctor_label': 'Dr. Sârbu Emanuel-Anton – medic primar',
                'icon_name': 'Bone',
                'schema_specialty': 'Orthopedic',
                'services': [
                    'Imobilizări cu aparat gipsat și materiale sintetice moderne',
                    'Infiltrații intra-articulare cu acid hialuronic / antiinflamatoare',
                    'Reduceri luxații și fracturi închise',
                    'Evaluare post-operatorie și extragere material osteosinteză',
                    'Control evoluție post-traumatică',
                ],
            },
            {
                'slug': 'recuperare-balneologie',
                'name': 'Recuperare Medicală, Medicină Fizică și Balneologie',
                'category': 'ambulatoriu',
                'description': 'Bază modernă de recuperare funcțională pentru pacienți cu afecțiuni reumatologice, post-traumatice și neurologice.',
                'location': 'Demisol / Aripa Bază Tratament',
                'phone_extension': 'Interior 130',
                'head_doctor_label': 'Dr. Oproiu Carmen Valeria – medic specialist',
                'icon_name': 'Sparkles',
                'schema_specialty': 'Physiotherapy',
                'services': [
                    'Electroterapie (curenți diadinamici, interferențiali, TENS)',
                    'Magnetoterapie și ultrasunete',
                    'Laserterapie de înaltă intensitate',
                    'Kinetoterapie individuală și pe grupe',
                    'Masaj terapeutic regional',
                ],
            },
            {
                'slug': 'laborator-analize',
                'name': 'Laborator de Analize Medicale',
                'category': 'suport',
                'description': 'Laborator acreditat RENAR ce execută o gamă extinsă de analize de biochimie, hematologie, imunologie și microbiologie.',
                'location': 'Demisol',
                'phone_extension': 'Interior 140',
                'head_doctor_label': 'Medic Șef Laborator',
                'icon_name': 'FlaskConical',
                'schema_specialty': 'LaboratoryScience',
                'services': [
                    'Hemoleucogramă completă cu formulă leucocitară',
                    'Biochimie serică (glicemie, profil lipidic, funcție hepatică și renală)',
                    'Coagulare (INR, Quick, Fibrinogen)',
                    'Imunologie și serologie virală',
                    'Uroculturi, exudate și antibiograme',
                ],
            },
            {
                'slug': 'radiologie-imagistica',
                'name': 'Radiologie și Imagistică Medicală',
                'category': 'suport',
                'description': 'Investigații radiologice digitale cu doză redusă de radiație și ecografie de înaltă rezoluție.',
                'location': 'Parter',
                'phone_extension': 'Interior 145',
                'head_doctor_label': 'Medic Coordonator Radiologie',
                'icon_name': 'Scan',
                'schema_specialty': 'Radiography',
                'services': [
                    'Radiografii pulmonare, osoase și articulare digitale',
                    'Ecografie generală și părți moi',
                    'Transmitere și arhivare imagini PACS digital',
                    'Interpretare promptă de către medici radiologi',
                ],
            },
            {
                'slug': 'farmacie-circuit-inchis',
                'name': 'Farmacie cu Circuit Închis',
                'category': 'suport',
                'description': 'Aprovizionarea, prepararea și eliberarea medicației specifice pentru toate secțiile spitalului.',
                'location': 'Demisol',
                'phone_extension': '0252 361 909',
                'head_doctor_label': 'Farm. Brîncoveanu Ecaterina – Farmacist Diriginte',
                'icon_name': 'Pill',
                'schema_specialty': 'Pharmacy',
                'services': [
                    'Eliberare medicamente pe condici de aparat',
                    'Monitorizare stocuri de urgență și antidoturi',
                    'Preparare soluții magistrale și oficinale sterile',
                    'Farmacovigilență activă',
                ],
            },
        ]

        result = {}
        for idx, item in enumerate(departments_seed, start=1):
            dept, _ = Department.objects.update_or_create(
                slug=item['slug'],
                defaults={
                    'name': item['name'],
                    'category': cat_map[item['category']],
                    'description': item['description'],
                    'location': item['location'],
                    'phone_extension': item['phone_extension'],
                    'head_doctor_label': item['head_doctor_label'],
                    'icon_name': item['icon_name'],
                    'schema_specialty': item['schema_specialty'],
                    'order': idx,
                    'is_active': True,
                },
            )
            dept.services.all().delete()
            DepartmentService.objects.bulk_create([
                DepartmentService(department=dept, name=srv_name, order=s_idx)
                for s_idx, srv_name in enumerate(item['services'], start=1)
            ])
            result[dept.slug] = dept
        return result

    def _seed_doctors(self, departments_by_slug: dict[str, Department]) -> None:
        doctors_seed = [
            ('cozaru-nicolae', 'Dr. Cozaru Nicolae', 'Medic Șef Secție / Medic Primar', 'Medicină Internă & Cardiologie', 'medicina-interna', 'Luni - Vineri: 08:00 - 13:00 (Secție), 13:00 - 15:00 (Ambulatoriu)', 'Cabinet 104, Etaj 1', True),
            ('stoian-sabina', 'Dr. Stoian Sabina Ramona', 'Medic Specialist Cardiologie / Medic Primar Medicina Muncii', 'Cardiologie & Medicina Muncii', 'cardiologie', 'Luni - Vineri: 08:30 - 14:30', 'Cabinet Cardiologie, Etaj 1', False),
            ('morariu-paul', 'Dr. Morariu Paul', 'Medic Primar', 'Chirurgie Generală', 'chirurgie-generala', 'Luni, Miercuri, Vineri: 08:00 - 14:00 (Bloc Operator / Consultații)', 'Cabinet Chirurgie, Etaj 2', True),
            ('vilceanu-mihai', 'Dr. Vîlceanu Mihai Cristian', 'Medic Specialist', 'Chirurgie Generală & Laparoscopică', 'chirurgie-generala', 'Marți, Joi: 08:00 - 14:00', 'Cabinet Chirurgie, Etaj 2', False),
            ('capatana-carolina', 'Dr. Căpățână Carolina', 'Medic Specialist', 'Obstetrică - Ginecologie', 'obstetrica-ginecologie', 'Luni - Vineri: 08:00 - 13:00', 'Cabinet Ginecologie, Etaj 2', True),
            ('shabatat-anwar', 'Dr. Shabatat Anwar', 'Medic Specialist', 'Obstetrică - Ginecologie', 'obstetrica-ginecologie', 'Luni - Vineri: 09:00 - 14:00', 'Cabinet Ginecologie, Etaj 2', False),
            ('popescu-elena', 'Dr. Popescu Elena-Andreea', 'Medic Specialist', 'Obstetrică - Ginecologie', 'obstetrica-ginecologie', 'Luni - Vineri: 08:30 - 13:30', 'Cabinet Ginecologie, Etaj 2', False),
            ('gherghinoiu-diana', 'Dr. Gherghinoiu-Puiulescu Diana Adina', 'Medic Specialist', 'Pediatrie', 'pediatrie', 'Luni - Vineri: 08:00 - 14:00', 'Cabinet Pediatrie, Etaj 3', True),
            ('iacob-cristian', 'Dr. Iacob Cristian Mihai', 'Medic Primar', 'Oftalmologie', 'oftalmologie', 'Luni - Vineri: 08:00 - 14:00', 'Cabinet Oftalmologie, Parter', True),
            ('grecu-anca', 'Dr. Grecu Anca Ștefania', 'Medic Specialist', 'Otorinolaringologie (O.R.L.)', 'orl', 'Luni - Vineri: 08:00 - 14:00', 'Cabinet ORL, Parter', True),
            ('sarbu-emanuel', 'Dr. Sârbu Emanuel-Anton', 'Medic Primar', 'Ortopedie - Traumatologie', 'ortopedie-traumatologie', 'Luni - Vineri: 08:30 - 14:00', 'Cabinet Ortopedie, Parter', True),
            ('oproiu-carmen', 'Dr. Oproiu Carmen Valeria', 'Medic Specialist', 'Recuperare, Medicină Fizică și Balneologie', 'recuperare-balneologie', 'Luni - Vineri: 08:00 - 15:00', 'Baza de Tratament, Demisol', True),
            ('stancu-mihaela', 'Dr. Stancu Mihaela Adriana', 'Medic Specialist', 'Medicină de Familie / Planificare Familială', 'ambulatoriu', 'Luni - Vineri: 08:00 - 14:00', 'Cabinet Planificare Familială, Parter', False),
            ('brincoveanu-ecaterina', 'Farm. Brîncoveanu Ecaterina', 'Farmacist Diriginte', 'Farmacie Clinică', 'farmacie-circuit-inchis', 'Luni - Vineri: 07:30 - 15:30', 'Farmacie Spital, Demisol', True),
        ]
        for idx, (slug, name, title, specialty, dept_slug, schedule, room, is_head) in enumerate(doctors_seed, start=1):
            Doctor.objects.update_or_create(
                slug=slug,
                defaults={
                    'name': name,
                    'title': title,
                    'specialty': specialty,
                    'department': departments_by_slug.get(dept_slug),
                    'department_code': dept_slug,
                    'schedule': schedule,
                    'room': room,
                    'is_head': is_head,
                    'order': idx,
                    'is_active': True,
                },
            )

    def _seed_gallery(self, frontend_public: Path) -> None:
        categories = [
            ('sediu', 'Sediu Spital', 1),
            ('echipa', 'Echipa Medicală', 2),
            ('bloc_operator', 'Bloc Operator & Chirurgie', 3),
            ('aparatura', 'Aparatură & Laborator', 4),
            ('saloane', 'Cabinete & Saloane', 5),
        ]
        cat_map = {}
        for slug, name, order in categories:
            cat, _ = GalleryCategory.objects.update_or_create(
                slug=slug,
                defaults={'name': name, 'order': order, 'is_active': True},
            )
            cat_map[slug] = cat

        photos = [
            ('sediu-spital', 'sediu', 'Sediul Spitalului Municipal Orșova', 'Sediu Oficial',
             'Fațada clădirii principale a Spitalului Municipal Orșova, Bulevardul Porțile de Fier nr. 34.',
             'images/sediu.jpeg', 'gallery/sediu.jpeg', 'main', True, 1),
            ('echipa-medicala', 'echipa', 'Echipa Medicală a Spitalului Orșova', 'Personal Sanitar',
             'Cadrele medicale, medicii specialiști și asistenții spitalului dedicați îngrijirii pacienților.',
             'images/gallery/image12.jpeg', 'gallery/image12.jpeg', 'none', True, 2),
            ('bloc-operator-chirurgie', 'bloc_operator', 'Blocul Operator & Sală de Chirurgie', 'Chirurgie',
             'Echipă chirurgicală în timpul unei intervenții în sala de operații complet echipată a spitalului.',
             'images/operatii.jpeg', 'gallery/operatii.jpeg', 'thumb_1', True, 3),
            ('lampi-chirurgicale', 'bloc_operator', 'Lămpi Scialitice Chirurgicale Moderne', 'Bloc Operator',
             'Sistem performant de iluminare chirurgicală pentru intervenții operatorii de înaltă precizie.',
             'images/lampi.jpeg', 'gallery/lampi.jpeg', 'none', False, 4),
            ('aparatura-diagnostic', 'aparatura', 'Echipamente Medicale de Diagnostic', 'Explorări Funcționale',
             'Aparatură medicală digitală pentru investigații funcționale și monitorizare pacienți.',
             'images/aparat.jpeg', 'gallery/aparat.jpeg', 'thumb_2', False, 5),
            ('laborator-analize', 'aparatura', 'Laborator de Analize Medicale', 'Laborator Clinic',
             'Analizoare biochimice automate de înaltă precizie și microscopie pentru analize medicale rapide.',
             'images/gallery/laborator-analize.jpg', 'gallery/laborator-analize.jpg', 'none', False, 6),
            ('cabinet-consultatii', 'saloane', 'Cabinet de Consultații Ambulatoriu', 'Ambulatoriu Integrat',
             'Spațiu modern și primitor destinat consultațiilor de specialitate ale medicilor din ambulatoriu.',
             'images/gallery/cabinet-consultatii.jpg', 'gallery/cabinet-consultatii.jpg', 'none', False, 7),
            ('salon-pacienti', 'saloane', 'Salon Pacienți & Spitalizare Continuă', 'Spitalizare',
             'Saloane luminoase, confortabile și igienizate, echipate cu paturi reglabile și monitorizare medicală.',
             'images/gallery/salon-pacienti.jpg', 'gallery/salon-pacienti.jpg', 'none', False, 8),
        ]
        for slug, cat_slug, title, tag, desc, src_rel, media_rel, hero_slot, featured, order in photos:
            stored_rel = _mirror_asset_to_media(frontend_public / src_rel, media_rel)
            GalleryPhoto.objects.update_or_create(
                slug=slug,
                defaults={
                    'category': cat_map[cat_slug],
                    'title': title,
                    'tag': tag,
                    'description': desc,
                    'image': stored_rel,
                    'hero_slot': hero_slot,
                    'is_featured': featured,
                    'order': order,
                    'is_active': True,
                },
            )

    def _seed_documents(self, docs_json_path: Path, frontend_public: Path) -> None:
        categories_seed = [
            ('meniuri', 'Meniuri Zilnice & Săptămânale', 'amber', 1),
            ('avere', 'Declarații Avere & Interese', 'blue', 2),
            ('concursuri', 'Concursuri & Carieră', 'slate', 3),
            ('medicamente', 'Consum Medicamente', 'emerald', 4),
            ('garzi', 'Grafic Gărzi Medici', 'purple', 5),
            ('diverse', 'Regulamente & Consiliu Etic', 'slate', 6),
            ('tarife', 'Tarife Servicii Medicale', 'teal', 7),
        ]
        cat_map = {}
        for slug, name, color, order in categories_seed:
            cat, _ = DocumentCategory.objects.update_or_create(
                slug=slug,
                defaults={'name': name, 'badge_color': color, 'order': order, 'is_active': True},
            )
            cat_map[slug] = cat

        if not docs_json_path.exists():
            self.stdout.write(self.style.WARNING(f'Lipsă fișier seed documente: {docs_json_path}'))
            return

        with open(docs_json_path, 'r', encoding='utf-8') as f:
            docs_data = json.load(f)

        existing_ids = set(OfficialDocument.objects.values_list('external_id', flat=True))
        to_create = []
        for entry in docs_data:
            ext_id = entry.get('id', '')
            if ext_id in existing_ids:
                continue

            cat_slug = entry.get('category', 'diverse')
            category = cat_map.get(cat_slug) or cat_map['diverse']
            year = int(entry.get('year') or 2025)
            filename = entry['filename']
            src_pdf = frontend_public / 'documents' / filename
            media_rel = _mirror_asset_to_media(src_pdf, f'documents/{year}/{filename}')
            size_bytes = int(entry.get('bytes') or 0)
            size_display = entry.get('fileSize') or format_file_size(size_bytes)

            to_create.append(OfficialDocument(
                external_id=ext_id,
                title=entry['title'][:350],
                category=category,
                year=year,
                file=media_rel,
                original_filename=filename[:300],
                file_size_bytes=size_bytes,
                file_size_display=size_display,
                is_active=True,
            ))

        if to_create:
            OfficialDocument.objects.bulk_create(to_create, batch_size=250)

    def _seed_careers(self, departments_by_slug: dict[str, Department]) -> None:
        def _find_doc(filename: str):
            return OfficialDocument.objects.filter(original_filename=filename).first()

        careers_seed = [
            {
                'slug': 'concurs-medici-urgenta',
                'title': 'Concurs pentru ocuparea posturilor de medic specialist Medicina de Urgență (CPU)',
                'status': 'activ',
                'publication_date': date(2026, 11, 10),
                'deadline_date': date(2026, 12, 5),
                'department_slug': 'compartiment-primiri-urgente',
                'department_name': 'Compartiment Primiri Urgențe (CPU)',
                'description': 'Spitalul Municipal Orșova organizează concurs conform legislației în vigoare pentru ocuparea a 2 posturi vacante de medic specialist medicină de urgență.',
                'attachments': [
                    ('Borderou rezultat final CPU', 'Borderou-Rezultat-final-concurs-posturi-medici-specialisti-medicina-de-urgenta.pdf'),
                    ('Tematică concurs OG', 'Tematica-concurs-OG.pdf'),
                    ('Formular de înscriere (Anexa 2)', 'Formular-de-inscriere-Anexa-Nr.2.pdf'),
                ],
            },
            {
                'slug': 'concurs-medicina-interna',
                'title': 'Concurs ocupare post vacant Medic Specialist - Medicină Internă',
                'status': 'in_desfasurare',
                'publication_date': date(2026, 10, 28),
                'deadline_date': date(2026, 11, 20),
                'department_slug': 'medicina-interna',
                'department_name': 'Secția Medicină Internă',
                'description': 'Post cu normă întreagă în cadrul secției Medicină Internă, asigurare continuitate asistență medicală și linie de gardă.',
                'attachments': [
                    ('Anunț examene completare', 'anunt-examene-completare.pdf'),
                    ('Formular de înscriere (Anexa 2)', 'Formular-de-inscriere-Anexa-Nr.2.pdf'),
                ],
            },
            {
                'slug': 'concurs-farmacist',
                'title': 'Concurs pentru funcția de Farmacist în cadrul Farmaciei cu Circuit Închis',
                'status': 'in_desfasurare',
                'publication_date': date(2026, 10, 15),
                'deadline_date': date(2026, 11, 12),
                'department_slug': 'farmacie-circuit-inchis',
                'department_name': 'Farmacie Circuit Închis',
                'description': 'Ocuparea postului vacant de farmacist cu normă întreagă. Candidații trebuie să fie membri ai Colegiului Farmaciștilor din România.',
                'attachments': [
                    ('Anunț contestații', 'anunt_contestatii-2017.05.25.pdf'),
                    ('Formular înscriere', 'Formular-de-inscriere-Anexa-Nr.2.pdf'),
                ],
            },
        ]

        for idx, item in enumerate(careers_seed, start=1):
            post, _ = CareerPost.objects.update_or_create(
                slug=item['slug'],
                defaults={
                    'title': item['title'],
                    'status': item['status'],
                    'publication_date': item['publication_date'],
                    'deadline_date': item['deadline_date'],
                    'department': departments_by_slug.get(item['department_slug']),
                    'department_name': item['department_name'],
                    'description': item['description'],
                    'order': idx,
                    'is_active': True,
                },
            )
            post.attachments.all().delete()
            for a_idx, (label, filename) in enumerate(item['attachments'], start=1):
                doc = _find_doc(filename)
                CareerAttachment.objects.create(
                    career=post,
                    name=label,
                    document=doc,
                    order=a_idx,
                )

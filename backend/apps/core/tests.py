"""Automated API integration tests for Spitalul Municipal Orșova backend."""

from datetime import date
import shutil
import tempfile
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APITestCase

from apps.careers.models import CareerAttachment, CareerPost
from apps.core.models import HeroStat, HospitalProfile, InstitutionalLink
from apps.departments.models import Department, DepartmentCategory, DepartmentService
from apps.doctors.models import Doctor
from apps.documents.models import DocumentCategory, OfficialDocument
from apps.feedback.models import PatientFeedback
from apps.gallery.models import GalleryCategory, GalleryPhoto
from apps.patient_guide.models import PatientInfoItem, TriageLevel


_TEST_MEDIA_DIR = tempfile.mkdtemp(prefix='orsova_test_media_')


@override_settings(MEDIA_ROOT=_TEST_MEDIA_DIR)
class HospitalApiTests(APITestCase):
    """Verify dynamic endpoints, pagination, facets, permissions, and validation."""

    @classmethod
    def tearDownClass(cls):
        super().tearDownClass()
        shutil.rmtree(_TEST_MEDIA_DIR, ignore_errors=True)

    def setUp(self):
        self.profile = HospitalProfile.objects.create(
            name='Spitalul Municipal Orșova',
            short_name='Spitalul Orșova',
            accreditation_badge='Unitate acreditată ANMCS',
            category_label='Categoria IV',
            hero_badge='Spital Public',
            hero_title_prefix='Îngrijire la ',
            hero_title_highlight='Porțile de Fier',
            hero_subtitle='Asistență medicală non-stop.',
            emergency_section_title='CPU Orșova',
            emergency_section_description='Urgențe 24/7.',
            address='Bd. Porțile de Fier 34',
            short_address='Bd. Porțile de Fier 34',
            street_address='Bd. Porțile de Fier 34',
            phone_primary='0252 361 908',
            email='spitalulorsova@gmail.com',
            schedule_cpu_summary='CPU 24/7',
            schedule_hospital='24/7',
            schedule_ambulatory='07:00 - 15:00',
            visiting_hours_weekday='15:00 - 17:00',
            visiting_hours_weekend='13:00 - 17:00',
            visiting_hours_note='Notă ATI',
            patient_rights_intro='Legea 46/2003',
            capacity_summary='120 paturi',
            catchment_area='40.000 locuitori',
            footer_about='Footer info',
            copyright_holder='Spitalul Municipal Orșova',
        )
        HeroStat.objects.create(profile=self.profile, value='120', label='Paturi', order=1)
        InstitutionalLink.objects.create(section='footer_patients', label='Medici', url='#medici', order=1)

        self.cat_amb = DepartmentCategory.objects.create(
            slug='ambulatoriu',
            name='Ambulatoriu',
            filter_label='Ambulatoriu',
            badge_variant='ambulatoriu',
            order=1,
        )
        self.dept = Department.objects.create(
            name='Cabinet Cardiologie',
            slug='cardiologie',
            category=self.cat_amb,
            description='Consultații cardiologice.',
            location='Etaj 1',
            phone_extension='112',
            order=1,
        )
        DepartmentService.objects.create(department=self.dept, name='EKG', order=1)

        self.doctor = Doctor.objects.create(
            name='Dr. Popescu Test',
            slug='popescu-test',
            title='Medic Primar',
            specialty='Cardiologie',
            department=self.dept,
            schedule='Luni-Vineri 08:00-14:00',
            room='Cabinet 101',
            is_head=True,
        )

        self.gal_cat = GalleryCategory.objects.create(slug='sediu', name='Sediu', order=1)
        GalleryPhoto.objects.create(
            title='Sediu Test',
            slug='sediu-test',
            category=self.gal_cat,
            tag='Sediu',
            description='Clădirea principală.',
            image=SimpleUploadedFile('sediu.jpg', b'fakejpgcontent', content_type='image/jpeg'),
            hero_slot='main',
        )

        self.doc_cat = DocumentCategory.objects.create(slug='garzi', name='Grafic Gărzi', badge_color='purple', order=1)
        self.doc = OfficialDocument.objects.create(
            external_id='doc-1',
            title='Grafic Gărzi Noiembrie 2026',
            category=self.doc_cat,
            year=2026,
            file=SimpleUploadedFile('garzi-2026.pdf', b'%PDF-1.4 test', content_type='application/pdf'),
        )
        OfficialDocument.objects.create(
            external_id='doc-2',
            title='Grafic Gărzi Decembrie 2025',
            category=self.doc_cat,
            year=2025,
            file=SimpleUploadedFile('garzi-2025.pdf', b'%PDF-1.4 test 2', content_type='application/pdf'),
        )

        career = CareerPost.objects.create(
            title='Concurs Medic Specialist',
            slug='concurs-medic',
            status='activ',
            publication_date=date(2026, 11, 1),
            deadline_date=date(2026, 12, 1),
            department=self.dept,
            description='Descriere concurs.',
        )
        CareerAttachment.objects.create(career=career, name='Anunț PDF', document=self.doc)

        TriageLevel.objects.create(title='Cod Roșu', subtitle='Imediat', color_variant='red', order=1)
        PatientInfoItem.objects.create(section='admission_doc', highlight_prefix='CI', content='Act identitate', order=1)

    def test_health_endpoint(self):
        response = self.client.get('/api/health/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'ok')
        self.assertEqual(response.data['counts']['documents'], 2)

    def test_overview_endpoint_aggregates_all_dynamic_sections(self):
        response = self.client.get('/api/hospital-overview/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['profile']['name'], 'Spitalul Municipal Orșova')
        self.assertEqual(len(response.data['departments']), 1)
        self.assertEqual(response.data['departments'][0]['services'], ['EKG'])
        self.assertEqual(len(response.data['doctors']), 1)
        self.assertEqual(len(response.data['careers']), 1)
        self.assertEqual(response.data['documents_facets']['total_documents'], 2)
        self.assertEqual(response.data['documents_facets']['years'], [2026, 2025])

    def test_documents_search_filter_and_pagination(self):
        response = self.client.get('/api/documents/?year=2026&search=Noiembrie')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['count'], 1)
        self.assertEqual(response.data['results'][0]['title'], 'Grafic Gărzi Noiembrie 2026')

    def test_feedback_submission_and_privacy(self):
        bad_res = self.client.post('/api/feedback/', {'patient_type': 'internat', 'rating': 6, 'comment': 'abc'})
        self.assertEqual(bad_res.status_code, status.HTTP_400_BAD_REQUEST)

        ok_res = self.client.post('/api/feedback/', {
            'patient_type': 'internat',
            'rating': 5,
            'comment': 'Personal medical foarte amabil și profesionist.',
        })
        self.assertEqual(ok_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(PatientFeedback.objects.count(), 1)

        # Unauthenticated users cannot read submitted patient feedback
        list_res = self.client.get('/api/feedback/')
        self.assertIn(list_res.status_code, (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN))

    def test_readonly_endpoints_block_anonymous_writes(self):
        res = self.client.post('/api/departments/', {'name': 'Fake'})
        self.assertIn(res.status_code, (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN))

    def test_custom_admin_dashboard_renders_metrics(self):
        User = get_user_model()
        admin_user = User.objects.create_superuser(
            username='testadmin',
            email='admin@example.com',
            password='StrongPassword!2026',
        )
        self.client.force_login(admin_user)
        res = self.client.get('/admin/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        html = res.content.decode('utf-8')
        self.assertIn('Tablou de Bord', html)
        self.assertIn('Distribuție Documente pe Categorii', html)
        self.assertIn('admin_theme/admin.css', html)

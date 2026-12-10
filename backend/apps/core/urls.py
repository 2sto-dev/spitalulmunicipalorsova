"""API URL router for Spitalul Municipal Orșova REST API."""

from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from apps.careers.views import CareerPostViewSet
from apps.core.views import HealthCheckView, HospitalOverviewView
from apps.departments.views import DepartmentCategoryViewSet, DepartmentViewSet
from apps.doctors.views import DoctorViewSet
from apps.documents.views import DocumentCategoryViewSet, OfficialDocumentViewSet
from apps.gallery.views import GalleryCategoryViewSet, GalleryPhotoViewSet
from apps.patient_guide.views import (
    ContactMessageViewSet,
    PatientFeedbackViewSet,
    PatientGuideOverviewView,
)

router = DefaultRouter()
router.register(r'department-categories', DepartmentCategoryViewSet, basename='department-category')
router.register(r'departments', DepartmentViewSet, basename='department')
router.register(r'doctors', DoctorViewSet, basename='doctor')
router.register(r'document-categories', DocumentCategoryViewSet, basename='document-category')
router.register(r'documents', OfficialDocumentViewSet, basename='document')
router.register(r'gallery-categories', GalleryCategoryViewSet, basename='gallery-category')
router.register(r'gallery', GalleryPhotoViewSet, basename='gallery')
router.register(r'careers', CareerPostViewSet, basename='career')
router.register(r'feedback', PatientFeedbackViewSet, basename='feedback')
router.register(r'contact', ContactMessageViewSet, basename='contact')

urlpatterns = [
    path('health/', HealthCheckView.as_view(), name='api-health'),
    path('hospital-overview/', HospitalOverviewView.as_view(), name='api-hospital-overview'),
    path('patient-guide/', PatientGuideOverviewView.as_view(), name='api-patient-guide'),
    path('auth/token/', TokenObtainPairView.as_view(), name='token-obtain-pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('', include(router.urls)),
]

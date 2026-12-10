"""Patient guide, triage levels, and public feedback/contact endpoints."""

from rest_framework import mixins, permissions, throttling, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.feedback.models import ContactMessage, PatientFeedback
from apps.patient_guide.models import PatientInfoItem, TriageLevel
from apps.patient_guide.serializers import (
    ContactMessageCreateSerializer,
    PatientFeedbackCreateSerializer,
    PatientInfoItemSerializer,
    TriageLevelSerializer,
)


class FeedbackSubmitThrottle(throttling.AnonRateThrottle):
    scope = 'feedback_submit'


class PatientGuideOverviewView(APIView):
    """Return active triage protocols, admission documents, and patient rights."""

    permission_classes = [permissions.AllowAny]

    def get(self, request):
        triage_levels = TriageLevel.objects.filter(is_active=True).order_by('order', 'id')
        info_items = PatientInfoItem.objects.filter(is_active=True).order_by('section', 'order', 'id')
        return Response({
            'triage_levels': TriageLevelSerializer(triage_levels, many=True).data,
            'admission_docs': PatientInfoItemSerializer(
                [i for i in info_items if i.section == 'admission_doc'],
                many=True,
            ).data,
            'patient_rights': PatientInfoItemSerializer(
                [i for i in info_items if i.section == 'patient_right'],
                many=True,
            ).data,
        })


class PatientFeedbackViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    viewsets.GenericViewSet,
):
    """Allow public creation (throttled) and admin-only listing of patient feedback."""

    queryset = PatientFeedback.objects.select_related('department').order_by('-created_at')
    serializer_class = PatientFeedbackCreateSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def get_throttles(self):
        if self.action == 'create':
            return [FeedbackSubmitThrottle()]
        return super().get_throttles()


class ContactMessageViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    viewsets.GenericViewSet,
):
    """Allow public secretariat contact submission and admin-only inspection."""

    queryset = ContactMessage.objects.order_by('-created_at')
    serializer_class = ContactMessageCreateSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def get_throttles(self):
        if self.action == 'create':
            return [FeedbackSubmitThrottle()]
        return super().get_throttles()

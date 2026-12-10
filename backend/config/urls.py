"""Root URL configuration for Spitalul Municipal Orșova backend."""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.static import serve

admin.site.site_header = 'Spitalul Municipal Orșova — Panou Administrativ'
admin.site.site_title = 'CMS Spitalul Municipal Orșova'
admin.site.index_title = 'Tablou de Bord Instituțional'
admin.site.site_url = getattr(settings, 'SITE_PUBLIC_URL', 'http://localhost:3000')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('apps.core.urls')),
    re_path(r'^media/(?P<path>.*)$', serve, {'document_root': settings.MEDIA_ROOT}),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

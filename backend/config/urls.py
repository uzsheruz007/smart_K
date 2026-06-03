from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/children/', include('children.urls')),
    path('api/activities/', include('activities.urls')),
    path('api/finance/', include('finance.urls')),
    path('api/communication/', include('communication.urls')),
    path('api/documents/', include('documents.urls')),
    path('api/token/refresh/', TokenRefreshView.as_view()),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

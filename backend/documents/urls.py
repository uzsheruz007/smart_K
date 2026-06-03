from django.urls import path
from .views import DocumentListCreateView, DocumentDetailView, WeeklyMenuListCreateView, WeeklyMenuDetailView

urlpatterns = [
    path('', DocumentListCreateView.as_view()),
    path('<int:pk>/', DocumentDetailView.as_view()),
    path('menu/', WeeklyMenuListCreateView.as_view()),
    path('menu/<int:pk>/', WeeklyMenuDetailView.as_view()),
]

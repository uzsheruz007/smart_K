from django.urls import path
from .views import CourseListCreateView, CourseDetailView, MediaListCreateView, MediaDetailView, ActivityListCreateView

urlpatterns = [
    path('courses/', CourseListCreateView.as_view()),
    path('courses/<int:pk>/', CourseDetailView.as_view()),
    path('media/', MediaListCreateView.as_view()),
    path('media/<int:pk>/', MediaDetailView.as_view()),
    path('', ActivityListCreateView.as_view()),
]

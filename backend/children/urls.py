from django.urls import path
from .views import (
    GroupListCreateView, GroupDetailView,
    ChildListCreateView, ChildDetailView,
    AttendanceListCreateView, DashboardStatsView
)

urlpatterns = [
    path('groups/', GroupListCreateView.as_view()),
    path('groups/<int:pk>/', GroupDetailView.as_view()),
    path('', ChildListCreateView.as_view()),
    path('<int:pk>/', ChildDetailView.as_view()),
    path('attendance/', AttendanceListCreateView.as_view()),
    path('stats/', DashboardStatsView.as_view()),
]

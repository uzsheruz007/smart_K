from django.urls import path
from .views import LoginView, RegisterView, ProfileView, UserListView

urlpatterns = [
    path('login/', LoginView.as_view()),
    path('register/', RegisterView.as_view()),
    path('profile/', ProfileView.as_view()),
    path('users/', UserListView.as_view()),
]

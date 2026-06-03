from django.urls import path
from .views import MessageListCreateView, NotificationListView, MarkReadView

urlpatterns = [
    path('messages/', MessageListCreateView.as_view()),
    path('notifications/', NotificationListView.as_view()),
    path('notifications/<int:pk>/read/', MarkReadView.as_view()),
]

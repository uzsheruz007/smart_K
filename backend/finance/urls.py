from django.urls import path
from .views import PaymentListCreateView, PaymentDetailView, FinanceSummaryView

urlpatterns = [
    path('', PaymentListCreateView.as_view()),
    path('<int:pk>/', PaymentDetailView.as_view()),
    path('summary/', FinanceSummaryView.as_view()),
]

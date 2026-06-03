from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Payment
from .serializers import PaymentSerializer


class PaymentListCreateView(generics.ListCreateAPIView):
    serializer_class = PaymentSerializer

    def get_queryset(self):
        qs = Payment.objects.all().order_by('-year', '-id')
        status = self.request.query_params.get('status')
        child_id = self.request.query_params.get('child')
        if status:
            qs = qs.filter(status=status)
        if child_id:
            qs = qs.filter(child_id=child_id)
        return qs


class PaymentDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer


class FinanceSummaryView(APIView):
    def get(self, request):
        total_paid = sum(p.amount for p in Payment.objects.filter(status='paid'))
        total_pending = Payment.objects.filter(status='pending').count()
        total_overdue = Payment.objects.filter(status='overdue').count()
        return Response({
            'total_paid': total_paid,
            'pending_count': total_pending,
            'overdue_count': total_overdue,
        })

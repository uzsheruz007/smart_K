from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q
from .models import Message, Notification
from .serializers import MessageSerializer, NotificationSerializer


class MessageListCreateView(generics.ListCreateAPIView):
    serializer_class = MessageSerializer

    def get_queryset(self):
        user = self.request.user
        other_id = self.request.query_params.get('with')
        qs = Message.objects.filter(Q(sender=user) | Q(receiver=user))
        if other_id:
            qs = qs.filter(Q(sender_id=other_id) | Q(receiver_id=other_id))
        return qs

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)


class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


class MarkReadView(APIView):
    def post(self, request, pk):
        notif = Notification.objects.get(pk=pk, user=request.user)
        notif.is_read = True
        notif.save()
        return Response({'status': 'ok'})

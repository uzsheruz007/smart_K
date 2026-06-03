from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Group, Child, Attendance
from .serializers import GroupSerializer, ChildSerializer, AttendanceSerializer
from datetime import date


class GroupListCreateView(generics.ListCreateAPIView):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer


class GroupDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Group.objects.all()
    serializer_class = GroupSerializer


class ChildListCreateView(generics.ListCreateAPIView):
    serializer_class = ChildSerializer

    def get_queryset(self):
        qs = Child.objects.filter(is_active=True)
        group_id = self.request.query_params.get('group')
        if group_id:
            qs = qs.filter(group_id=group_id)
        return qs


class ChildDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Child.objects.all()
    serializer_class = ChildSerializer


class AttendanceListCreateView(generics.ListCreateAPIView):
    serializer_class = AttendanceSerializer

    def get_queryset(self):
        qs = Attendance.objects.all()
        child_id = self.request.query_params.get('child')
        att_date = self.request.query_params.get('date')
        group_id = self.request.query_params.get('group')
        if child_id:
            qs = qs.filter(child_id=child_id)
        if att_date:
            qs = qs.filter(date=att_date)
        if group_id:
            qs = qs.filter(child__group_id=group_id)
        return qs


class DashboardStatsView(APIView):
    def get(self, request):
        total_children = Child.objects.filter(is_active=True).count()
        total_groups = Group.objects.count()
        today = date.today()
        today_present = Attendance.objects.filter(date=today, is_present=True).count()
        today_total = Attendance.objects.filter(date=today).count()
        attendance_pct = round((today_present / today_total * 100) if today_total else 0)
        return Response({
            'total_children': total_children,
            'total_groups': total_groups,
            'today_attendance': attendance_pct,
        })

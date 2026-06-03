from rest_framework import generics
from .models import Course, MediaContent, Activity
from .serializers import CourseSerializer, MediaContentSerializer, ActivitySerializer


class CourseListCreateView(generics.ListCreateAPIView):
    queryset = Course.objects.filter(is_active=True)
    serializer_class = CourseSerializer


class CourseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer


class MediaListCreateView(generics.ListCreateAPIView):
    serializer_class = MediaContentSerializer

    def get_queryset(self):
        qs = MediaContent.objects.filter(is_active=True)
        content_type = self.request.query_params.get('type')
        if content_type:
            qs = qs.filter(content_type=content_type)
        return qs


class MediaDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = MediaContent.objects.all()
    serializer_class = MediaContentSerializer


class ActivityListCreateView(generics.ListCreateAPIView):
    queryset = Activity.objects.all().order_by('-created_at')
    serializer_class = ActivitySerializer

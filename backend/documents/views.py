from rest_framework import generics
from .models import Document, WeeklyMenu
from .serializers import DocumentSerializer, WeeklyMenuSerializer


class DocumentListCreateView(generics.ListCreateAPIView):
    serializer_class = DocumentSerializer

    def get_queryset(self):
        qs = Document.objects.all().order_by('-created_at')
        doc_type = self.request.query_params.get('type')
        if doc_type:
            qs = qs.filter(doc_type=doc_type)
        return qs


class DocumentDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Document.objects.all()
    serializer_class = DocumentSerializer


class WeeklyMenuListCreateView(generics.ListCreateAPIView):
    serializer_class = WeeklyMenuSerializer

    def get_queryset(self):
        week = self.request.query_params.get('week', 1)
        return WeeklyMenu.objects.filter(week_number=week)


class WeeklyMenuDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = WeeklyMenu.objects.all()
    serializer_class = WeeklyMenuSerializer

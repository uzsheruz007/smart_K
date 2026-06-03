from rest_framework import serializers
from .models import Group, Child, Attendance


class GroupSerializer(serializers.ModelSerializer):
    children_count = serializers.SerializerMethodField()
    teacher_name = serializers.SerializerMethodField()

    class Meta:
        model = Group
        fields = '__all__'

    def get_children_count(self, obj):
        return obj.children.filter(is_active=True).count()

    def get_teacher_name(self, obj):
        if obj.teacher:
            return obj.teacher.get_full_name()
        return None


class ChildSerializer(serializers.ModelSerializer):
    group_name = serializers.SerializerMethodField()
    parent_name = serializers.SerializerMethodField()
    attendance_percent = serializers.SerializerMethodField()

    class Meta:
        model = Child
        fields = '__all__'

    def get_group_name(self, obj):
        return obj.group.name if obj.group else None

    def get_parent_name(self, obj):
        return obj.parent.get_full_name() if obj.parent else None

    def get_attendance_percent(self, obj):
        total = obj.attendances.count()
        if total == 0:
            return 0
        present = obj.attendances.filter(is_present=True).count()
        return round((present / total) * 100)


class AttendanceSerializer(serializers.ModelSerializer):
    child_name = serializers.SerializerMethodField()

    class Meta:
        model = Attendance
        fields = '__all__'

    def get_child_name(self, obj):
        return str(obj.child)

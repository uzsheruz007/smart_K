from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    child_name = serializers.SerializerMethodField()
    parent_name = serializers.SerializerMethodField()

    class Meta:
        model = Payment
        fields = '__all__'

    def get_child_name(self, obj):
        return str(obj.child)

    def get_parent_name(self, obj):
        if obj.child.parent:
            return obj.child.parent.get_full_name()
        return None

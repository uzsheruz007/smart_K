from django.db import models
from children.models import Child


class Payment(models.Model):
    METHOD_CHOICES = [
        ('naqd', 'Naqd'),
        ('click', 'Click'),
        ('payme', 'Payme'),
        ('uzcard', 'UzCard'),
    ]
    STATUS_CHOICES = [
        ('paid', "To'langan"),
        ('pending', 'Kutilmoqda'),
        ('overdue', 'Muddati o\'tgan'),
    ]
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='payments')
    month = models.CharField(max_length=20)
    year = models.IntegerField()
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    method = models.CharField(max_length=20, choices=METHOD_CHOICES, default='naqd')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    paid_at = models.DateTimeField(blank=True, null=True)
    note = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.child} - {self.month}/{self.year} - {self.status}"

from django.db import models


class Document(models.Model):
    TYPE_CHOICES = [
        ('davomat', 'Davomat'),
        ('reja', 'Ish reja'),
        ('dastur', "O'quv dastur"),
        ('hisobot', 'Hisobot'),
        ('boshqa', 'Boshqa'),
    ]
    title = models.CharField(max_length=200)
    doc_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    file = models.FileField(upload_to='documents/', blank=True, null=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    icon = models.CharField(max_length=10, default='📄')

    def __str__(self):
        return self.title


class WeeklyMenu(models.Model):
    DAY_CHOICES = [
        ('dushanba', 'Dushanba'),
        ('seshanba', 'Seshanba'),
        ('chorshanba', 'Chorshanba'),
        ('payshanba', 'Payshanba'),
        ('juma', 'Juma'),
    ]
    day = models.CharField(max_length=20, choices=DAY_CHOICES)
    breakfast = models.CharField(max_length=200)
    lunch = models.CharField(max_length=200)
    snack = models.CharField(max_length=200)
    week_number = models.IntegerField(default=1)

    class Meta:
        unique_together = ['day', 'week_number']
        ordering = ['week_number', 'day']

    def __str__(self):
        return f"{self.day} - Hafta {self.week_number}"

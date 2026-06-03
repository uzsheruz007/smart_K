from django.db import models
from accounts.models import User


class Group(models.Model):
    AGE_CHOICES = [
        ('kichik', 'Kichik (3-4 yosh)'),
        ('orta', "O'rta (4-5 yosh)"),
        ('katta', 'Katta (5-6 yosh)'),
        ('tayyorlov', 'Tayyorlov (6-7 yosh)'),
    ]
    name = models.CharField(max_length=100)
    age_group = models.CharField(max_length=20, choices=AGE_CHOICES)
    teacher = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='teaching_groups')
    capacity = models.IntegerField(default=20)

    def __str__(self):
        return self.name


class Child(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    birth_date = models.DateField()
    group = models.ForeignKey(Group, on_delete=models.SET_NULL, null=True, related_name='children')
    parent = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='children')
    photo = models.ImageField(upload_to='children/', blank=True, null=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class Attendance(models.Model):
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='attendances')
    date = models.DateField()
    is_present = models.BooleanField(default=True)
    note = models.CharField(max_length=200, blank=True)

    class Meta:
        unique_together = ['child', 'date']

    def __str__(self):
        status = "Keldi" if self.is_present else "Kelmadi"
        return f"{self.child} - {self.date} - {status}"

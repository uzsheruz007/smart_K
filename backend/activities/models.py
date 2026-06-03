from django.db import models


class Course(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    teacher = models.CharField(max_length=100)
    icon = models.CharField(max_length=10, default='🎓')
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class MediaContent(models.Model):
    TYPE_CHOICES = [
        ('ertak', 'Ertak'),
        ('dars', 'Videodars'),
        ('qoshiq', "Qo'shiq"),
        ('multfilm', 'Multfilm'),
    ]
    title = models.CharField(max_length=200)
    content_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    thumbnail = models.ImageField(upload_to='media_thumbnails/', blank=True, null=True)
    video_url = models.URLField(blank=True)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=10, default='🎬')
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title


class Activity(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    activity_type = models.CharField(max_length=50)
    icon = models.CharField(max_length=10, default='📚')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

from django.core.management.base import BaseCommand
from accounts.models import User


class Command(BaseCommand):
    help = 'Demo foydalanuvchilarni yaratadi'

    def handle(self, *args, **kwargs):
        users = [
            {
                'username': 'admin',
                'password': 'admin123',
                'first_name': 'Admin',
                'last_name': 'User',
                'role': 'admin',
                'is_staff': True,
                'is_superuser': True,
            },
            {
                'username': 'dilnoza',
                'password': 'teacher123',
                'first_name': 'Dilnoza',
                'last_name': 'Axmedova',
                'role': 'teacher',
            },
            {
                'username': 'aziz_aliyev',
                'password': 'parent123',
                'first_name': 'Aziz',
                'last_name': 'Aliyev',
                'role': 'parent',
            },
        ]

        for data in users:
            password = data.pop('password')
            user, created = User.objects.get_or_create(
                username=data['username'],
                defaults=data,
            )
            if created:
                user.set_password(password)
                user.save()
                self.stdout.write(self.style.SUCCESS(f"Yaratildi: {user.username}"))
            else:
                self.stdout.write(self.style.WARNING(f"Allaqachon mavjud: {user.username}"))

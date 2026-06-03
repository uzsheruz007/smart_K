"""
Boshlang'ich ma'lumotlarni bazaga yuklash uchun script.
Ishlatish: python seed_data.py
"""
import os
import sys
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
django.setup()

from accounts.models import User
from children.models import Group, Child, Attendance
from activities.models import Course, MediaContent
from finance.models import Payment
from documents.models import Document, WeeklyMenu
from datetime import date, timedelta
import random

print("Ma'lumotlar yuklanmoqda...")

# Superuser (admin)
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@smartkids.uz', 'admin123',
                                  first_name='Farangiz', last_name='Jumaboyeva', role='admin')
    print("✅ Admin yaratildi: admin / admin123")

# Teachers
teachers_data = [
    ('dilnoza', 'Dilnoza', 'Axmedova', 'dilnoza@smartkids.uz'),
    ('aziza', 'Aziza', 'Karimova', 'aziza@smartkids.uz'),
    ('gulnoza', 'Gulnoza', 'Raximova', 'gulnoza@smartkids.uz'),
    ('malika', 'Malika', 'Sobirov', 'malika@smartkids.uz'),
]
teachers = []
for username, first, last, email in teachers_data:
    if not User.objects.filter(username=username).exists():
        t = User.objects.create_user(username, email, 'teacher123',
                                     first_name=first, last_name=last, role='teacher', phone='+998901234567')
        teachers.append(t)
    else:
        teachers.append(User.objects.get(username=username))
print(f"✅ {len(teachers)} tarbiyachi yaratildi")

# Parents
parents_data = [
    ('aziz_aliyev', 'Aziz', 'Aliyev'), ('anvar_karimov', 'Anvar', 'Karimov'),
    ('sardor_baxt', 'Sardor', 'Baxtiyorov'), ('bekzod_nazarov', 'Bekzod', 'Nazarov'),
    ('jasur_yusupov', 'Jasur', 'Yusupov'),
]
parents = []
for username, first, last in parents_data:
    if not User.objects.filter(username=username).exists():
        p = User.objects.create_user(username, f'{username}@mail.uz', 'parent123',
                                     first_name=first, last_name=last, role='parent')
        parents.append(p)
    else:
        parents.append(User.objects.get(username=username))
print(f"✅ {len(parents)} ota-ona yaratildi")

# Groups
groups_data = [
    ('Bilimdon', 'katta', teachers[0]),
    ('Yulduzcha', 'orta', teachers[1]),
    ('Kamalak', 'kichik', teachers[2]),
    ("Erto'plar", 'tayyorlov', teachers[3]),
]
groups = []
for name, age, teacher in groups_data:
    g, _ = Group.objects.get_or_create(name=name, defaults={'age_group': age, 'teacher': teacher, 'capacity': 20})
    groups.append(g)
print(f"✅ {len(groups)} guruh yaratildi")

# Children
children_data = [
    ('Umar', 'Aliyev', '2020-03-15', groups[0], parents[0]),
    ('Omina', 'Saidova', '2021-06-20', groups[1], parents[1]),
    ('Anas', 'Karimov', '2021-08-10', groups[2], parents[2]),
    ('Jasur', 'Baxtiyorov', '2020-11-05', groups[0], parents[3]),
    ('Soliha', 'Nazarova', '2021-01-22', groups[1], parents[4]),
    ('Kamola', 'Yusupova', '2022-04-18', groups[2], parents[0]),
    ('Bobur', 'Rahimov', '2019-09-30', groups[3], parents[1]),
    ('Zulfiya', 'Toshmatova', '2020-07-12', groups[0], parents[2]),
]
children = []
for fname, lname, bdate, group, parent in children_data:
    c, _ = Child.objects.get_or_create(
        first_name=fname, last_name=lname,
        defaults={'birth_date': bdate, 'group': group, 'parent': parent}
    )
    children.append(c)
print(f"✅ {len(children)} bola yaratildi")

# Attendance
today = date.today()
for child in children:
    for i in range(20):
        att_date = today - timedelta(days=i)
        if att_date.weekday() < 5:
            Attendance.objects.get_or_create(
                child=child, date=att_date,
                defaults={'is_present': random.random() > 0.1}
            )
print("✅ Davomat ma'lumotlari yaratildi")

# Payments
months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May']
for child in children:
    for month in months:
        statuses = ['paid', 'paid', 'paid', 'pending', 'overdue']
        Payment.objects.get_or_create(
            child=child, month=month, year=2026,
            defaults={
                'amount': 700000,
                'method': random.choice(['naqd', 'click', 'payme']),
                'status': random.choice(statuses),
            }
        )
print("✅ To'lovlar ma'lumotlari yaratildi")

# Courses
courses = [
    ("Mental Arifmetika", "Aqliy arifmetika va tez hisoblash", 180000, "Sardor Sobirov", "🧮"),
    ("Ingliz tili (Play & Learn)", "O'yin orqali ingliz tili", 220000, "Miss Dilnoza", "🇬🇧"),
    ("Badiiy san'at", "Rasm chizish va ijodkorlik", 150000, "Aziz Rahimov", "🎨"),
    ("Robototexnika", "Lego va robot qurilishi", 250000, "Bekzod Ergashev", "🤖"),
]
for name, desc, price, teacher, icon in courses:
    Course.objects.get_or_create(name=name, defaults={'description': desc, 'price': price, 'teacher': teacher, 'icon': icon})
print("✅ Kurslar yaratildi")

# Media
media_items = [
    ("Zumrad va Qimmat", "ertak", "🎭"),
    ("Ingliz tili: Ranglar", "dars", "🌈"),
    ("Raqamlarni o'rganamiz", "dars", "🔢"),
    ("Lochinbek va Do'stlar", "multfilm", "🎬"),
    ("ABC qo'shig'i", "qoshiq", "🎵"),
    ("Hayvonlarni taniylik", "dars", "🦁"),
]
for title, mtype, icon in media_items:
    MediaContent.objects.get_or_create(title=title, defaults={'content_type': mtype, 'icon': icon})
print("✅ Media kontentlar yaratildi")

# Documents
docs = [
    ("Fevral Davomati", "davomat", "📊"),
    ("Mart Ish Reja", "reja", "📅"),
    ("Ilk Qadam Dasturi", "dastur", "📘"),
    ("Rivojlanish Xaritasi", "hisobot", "🗺️"),
]
for title, dtype, icon in docs:
    Document.objects.get_or_create(title=title, defaults={'doc_type': dtype, 'icon': icon})
print("✅ Hujjatlar yaratildi")

# Weekly Menu
menu_data = [
    ('dushanba', 'Shirguruch, Sariyog\'', 'Mastava, Somsa', 'Keks, Sut'),
    ('seshanba', 'Quymoq, Choy', "No'xatli sho'rva, Osh", 'Olma, Sharbat'),
    ('chorshanba', 'Grechka, Tuxum', "Lag'mon, Mevalar", 'Pechenye, Sut'),
    ('payshanba', 'Manna bo\'tqasi', 'Sho\'rva, Kotlet', 'Banan, Choy'),
    ('juma', 'Tuxum, Qaymoq', 'Moshxo\'rda, Baliq', 'Bulochka, Kakao'),
]
for day, breakfast, lunch, snack in menu_data:
    WeeklyMenu.objects.get_or_create(day=day, week_number=1,
                                     defaults={'breakfast': breakfast, 'lunch': lunch, 'snack': snack})
print("✅ Haftalik menyu yaratildi")

print("\n🎉 Barcha ma'lumotlar muvaffaqiyatli yuklandi!")
print("Admin: username=admin, parol=admin123")
print("Tarbiyachi: username=dilnoza, parol=teacher123")
print("Ota-ona: username=aziz_aliyev, parol=parent123")

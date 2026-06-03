# Smart Kids - Maktabgacha Ta'lim Platformasi

Maktabgacha ta'lim muassalari uchun mo'ljallangan onlayn boshqaruv tizimi.

## Ishga tushirish

### 1. Backend (Django)
```bash
cd backend
py -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python seed_data.py        # demo ma'lumotlarni yuklash
python manage.py runserver # http://localhost:8000
```

### 2. Frontend (React)
```bash
cd frontend
npm install
npm run dev  # http://localhost:3000
```

### Yoki avtomatik:
```
start.bat  (ikkalasini bir vaqtda ishga tushiradi)
```

## Demo kirish ma'lumotlari
- **Admin:** `admin` / `admin123`
- **Tarbiyachi:** `dilnoza` / `teacher123`
- **Ota-ona:** `aziz_aliyev` / `parent123`

## Sahifalar
| Sahifa | Yo'l | Tavsif |
|--------|------|--------|
| Bosh sahifa | `/` | Dashboard - statistika va tezkor ma'lumotlar |
| Bolalar | `/children` | Bolalar ro'yxati, guruhlar, davomat |
| Tarbiyachilar | `/teachers` | Xodimlar va guruh boshqaruvi |
| Hujjatlar | `/documents` | E-jurnal, ish reja, o'quv dastur |
| Taomnoma | `/menu` | Haftalik ovqatlanish jadvali |
| Kurslar | `/courses` | To'lovli rivojlantiruvchi kurslar |
| Media | `/media` | Ertaklar, multfilm, videodarslar |
| To'lovlar | `/finance` | Moliyaviy hisobot va to'lovlar |
| Chat | `/chat` | Ota-onalar bilan muloqot |

## API Endpointlar
- `POST /api/auth/login/` - Tizimga kirish
- `GET/POST /api/children/` - Bolalar
- `GET/POST /api/children/groups/` - Guruhlar
- `GET /api/children/stats/` - Dashboard statistika
- `GET/POST /api/activities/courses/` - Kurslar
- `GET/POST /api/finance/` - To'lovlar
- `GET/POST /api/communication/messages/` - Xabarlar
- `GET/POST /api/documents/` - Hujjatlar
- `GET/POST /api/documents/menu/` - Haftalik menyu

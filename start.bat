@echo off
echo ========================================
echo    Smart Kids - Loyihani Ishga Tushirish
echo ========================================
echo.

echo [1/4] Backend uchun virtual muhit yaratilmoqda...
cd backend
if not exist venv (
    python -m venv venv
)
call venv\Scripts\activate

echo [2/4] Backend kutubxonalari o'rnatilmoqda...
pip install -r requirements.txt

echo [3/4] Ma'lumotlar bazasi yaratilmoqda...
python manage.py makemigrations
python manage.py migrate

echo [4/4] Boshlang'ich ma'lumotlar yuklanmoqda...
python seed_data.py

echo.
echo Backend tayyor! http://localhost:8000
echo Admin panel: http://localhost:8000/admin
echo.

start cmd /k "call venv\Scripts\activate && python manage.py runserver"

cd ..\frontend
echo.
echo Frontend o'rnatilmoqda...
if not exist node_modules (
    npm install
)
echo.
echo Frontend tayyor! http://localhost:3000
start cmd /k "npm run dev"

echo.
echo ========================================
echo Ikkala server ham ishga tushdi!
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8000
echo ========================================
pause

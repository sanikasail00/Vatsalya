@echo off
echo.
echo ===================================
echo   Vatsalya AI - Starting Backend
echo ===================================
echo.

cd backend

echo Checking dependencies...
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting MongoDB and Backend Server...
echo.

start "Vatsalya AI Backend" cmd /k "npm run dev"

echo.
echo Backend server is starting...
echo Check the new window for backend status
echo.
pause

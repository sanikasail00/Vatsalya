@echo off
echo.
echo ====================================
echo   Vatsalya AI - Starting Frontend
echo ====================================
echo.

echo Starting HTTP Server on port 3000...
echo.
echo Frontend will be available at:
echo http://localhost:3000
echo.

npx http-server . -p 3000 -o

pause

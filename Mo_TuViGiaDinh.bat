@echo off
setlocal
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"

if not exist "dist\index.html" (
  echo [Tu Vi Gia Dinh] Lan dau khoi tao ban build cuc bo...
  call npm run build
  if errorlevel 1 (
    echo [Loi] Khong the build ung dung. Kiem tra Node.js trong C:\Program Files\nodejs
    pause
    exit /b 1
  )
)

echo ========================================================
echo   TU VI GIA DINH - DANG CHAY CUC BO
echo   Mo tren may tinh nay: http://localhost:4173
echo   Luu y: Giu cua so nay mo trong khi xem la so cuc bo.
echo ========================================================

start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:4173"
call npx vite preview --host --port 4173
pause

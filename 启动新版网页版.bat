@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo  ============================================
echo   侦火驰援 · Graphic Realism 网页版
echo  ============================================
echo.
echo   启动后浏览器会自动打开：
echo   http://localhost:3031
echo.
echo   关闭本窗口，或按 Ctrl+C，即停止服务。
echo.

call npm run dev:graphic
pause

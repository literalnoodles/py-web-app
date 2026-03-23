@echo off
echo Starting FastAPI WebSocket Chat App in production mode...
echo.

echo Building React frontend...
cd frontend
pnpm build
if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)

echo.
echo Starting Production Server on http://localhost:8000
cd ../backend
set ENV=production
uv run python main.py

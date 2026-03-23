@echo off
echo Starting FastAPI WebSocket Chat App in development mode...
echo.

echo Starting Backend (FastAPI) on http://localhost:8000
cd backend
start uv run uvicorn main:app --host 0.0.0.0 --port 8000 --reload

echo.
echo Starting Frontend (React) on http://localhost:5173
cd ../frontend
start pnpm dev

echo.
echo Both servers started!
echo - Backend: http://localhost:8000
echo - Frontend: http://localhost:5173
echo.
echo Press any key to stop all servers
pause >nul
echo Stopping servers...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8000') do taskkill /F /PID %%a /T
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5173') do taskkill /F /PID %%a /T
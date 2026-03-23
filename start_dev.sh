#!/bin/bash
echo "Starting FastAPI WebSocket Chat App in development mode..."
echo ""

echo "Starting Backend (FastAPI) on http://localhost:8000"
cd backend
# Use uvicorn with reload flag
uv run uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!

echo ""
echo "Starting Frontend (React) on http://localhost:5173"
cd ../frontend
pnpm dev &
FRONTEND_PID=$!

echo ""
echo "Both servers started!"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop all servers"

# Trap Ctrl+C to kill both processes
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT

# Wait for both processes
wait

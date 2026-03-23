#!/bin/bash
echo "Starting FastAPI WebSocket Chat App in production mode..."
echo ""

echo "Building React frontend..."
cd frontend
pnpm build
if [ $? -ne 0 ]; then
    echo "Build failed!"
    exit 1
fi

echo ""
echo "Starting Production Server on http://localhost:8000"
cd ../backend
export ENV=production
uv run python main.py

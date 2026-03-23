# Project Summary: FastAPI WebSocket + React Chat App

## Overview
A real-time chat application demonstrating WebSocket communication between a FastAPI backend and a React frontend, built with modern tooling.

## Tech Stack

### Backend (FastAPI)
- **Package Manager**: `uv` (Python)
- **Framework**: FastAPI
- **WebSocket**: Built-in WebSocket support
- **Server**: Uvicorn

### Frontend (React)
- **Package Manager**: `pnpm` (Node.js)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Framework**: React

## Project Structure

```
.
├── README.md                     # Main project documentation
├── PROJECT_SUMMARY.md           # This file
├── .gitignore                   # Root git ignore
├── start_dev.sh / .bat          # Development startup scripts
├── start_prod.sh / .bat         # Production startup scripts
├── backend/                     # FastAPI application
│   ├── main.py                  # FastAPI server with WebSocket
│   ├── pyproject.toml          # Python dependencies (uv)
│   ├── uv.lock                 # Dependency lock file
│   ├── static/                 # Compiled React app (production)
│   └── templates/              # Jinja2 templates (optional)
└── frontend/                    # React application
    ├── src/
    │   ├── App.jsx             # Main React component with WebSocket
    │   ├── main.jsx            # React entry point
    │   └── index.css           # Tailwind CSS imports
    ├── package.json            # Node dependencies (pnpm)
    ├── vite.config.js          # Vite configuration
    └── pnpm-lock.yaml          # Dependency lock file
```

## Features

### WebSocket Chat
- Real-time messaging between clients
- Client identification with random IDs
- Message broadcasting to all connected clients
- Connection status indicators

### Development Mode
- **Backend**: Runs on `http://localhost:8000`
- **Frontend**: Runs on `http://localhost:5173` with hot reload
- Vite proxy forwards `/ws` connections to backend

### Production Mode
- React app compiled to static files
- FastAPI serves compiled React app
- Single server on `http://localhost:8000`

## Running the Application

### Development Mode
```bash
# Using shell scripts (Linux/Mac)
./start_dev.sh

# Or manually:
# Terminal 1 - Backend
cd backend
uv run python main.py

# Terminal 2 - Frontend
cd frontend
pnpm dev
```

### Production Mode
```bash
# Using shell scripts (Linux/Mac)
./start_prod.sh

# Or manually:
# Build React app
cd frontend
pnpm build

# Start production server
cd backend
export ENV=production
uv run python main.py
```

## API Endpoints

### HTTP
- `GET /` - Serves React app (production) or status (dev)
- `GET /{path}` - Static file serving (production)

### WebSocket
- `WS /ws/{client_id}` - WebSocket endpoint for chat

## Messages
- **Client → Server**: Plain text message
- **Server → Client**: 
  - Echo: "You wrote: {message}"
  - Broadcast: "Client #{id} says: {message}"
  - System: Connection/disconnection notices

## Notes
- Client ID is randomly generated on client side
- Tailwind CSS v4 configuration used
- Production build outputs to backend/static/
- Environment variable `ENV=production` controls production mode

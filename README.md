# FastAPI WebSocket + React Chat App

A simple real-time chat application demonstrating WebSocket communication between a FastAPI backend and a React frontend.

## Features

- **Backend**: FastAPI with WebSocket support using `uv` package manager
- **Frontend**: React app with Vite, pnpm, and Tailwind CSS
- **WebSocket**: Real-time bidirectional communication
- **Development**: Hot reload for React app
- **Production**: Compiled React app served by FastAPI

## Project Structure

```
.
├── backend/           # FastAPI application
│   ├── main.py        # FastAPI server with WebSocket
│   ├── pyproject.toml # Python dependencies (managed by uv)
│   └── static/        # Compiled React app (production)
├── frontend/          # React application
│   ├── src/           # React components
│   ├── package.json   # Node dependencies (managed by pnpm)
│   └── vite.config.js # Vite configuration
└── README.md          # This file
```

## Quick Start

### Prerequisites

- Python 3.8+
- Node.js 18+
- `uv` package manager (for Python)
- `pnpm` package manager (for Node.js)

### Installation

1. **Backend Setup**:
   ```bash
   cd backend
   uv sync  # Installs Python dependencies
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   pnpm install  # Installs Node dependencies
   ```

### Development Mode

1. **Start the FastAPI backend**:
   ```bash
   cd backend
   uv run python main.py
   ```
   Server runs on `http://localhost:8000`

2. **Start the React frontend** (in a new terminal):
   ```bash
   cd frontend
   pnpm dev
   ```
   Dev server runs on `http://localhost:5173`

3. **Access the app**:
   - Open `http://localhost:5173` in your browser
   - The React app connects to the WebSocket at `ws://localhost:8000/ws/{client_id}`

### Production Build

1. **Build the React app**:
   ```bash
   cd frontend
   pnpm build
   ```
   This compiles the React app to the backend's `static/` directory.

2. **Start the FastAPI server**:
   ```bash
   cd backend
   uv run python main.py
   ```
   The server will automatically serve the compiled React app.

3. **Access the app**:
   - Open `http://localhost:8000` in your browser

## WebSocket Protocol

The WebSocket endpoint follows this pattern:
- **URL**: `ws://localhost:8000/ws/{client_id}`
- **Messages**: 
  - Client sends: Plain text message
  - Server broadcasts: "Client #{id} says: {message}"
  - Server echoes: "You wrote: {message}"

## Development Notes

- The frontend uses a Vite proxy to forward WebSocket connections to the backend during development
- In production, the compiled React app is served directly by FastAPI
- Tailwind CSS is used for styling with the latest v4 configuration
- The client ID is randomly generated on the client side for identification

## Technologies Used

- **Backend**: FastAPI, uvicorn, websockets, uv
- **Frontend**: React, Vite, Tailwind CSS, pnpm

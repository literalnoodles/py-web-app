import uvicorn
import os
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pathlib import Path
import json

app = FastAPI()

# Check if we're in production mode (use environment variable)
STATIC_DIR = Path(__file__).parent / "static"
IS_PRODUCTION = os.getenv("ENV", "development") == "production"

# Set up templates for serving the React app in production
templates = Jinja2Templates(directory="templates")

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

def ping():
    print('pong')
    return "pong"

FUNCTIONS = {
    "ping": ping,
}

# Serve React app in production
if IS_PRODUCTION:
    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
    
    @app.get("/")
    async def serve_react():
        index_path = STATIC_DIR / "index.html"
        if index_path.exists():
            return FileResponse(index_path)
        return {"message": "Frontend not built yet"}
    
    @app.get("/{full_path:path}")
    async def serve_react_catchall(full_path: str):
        file_path = STATIC_DIR / full_path
        if file_path.exists() and file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(STATIC_DIR / "index.html")
else:
    @app.get("/")
    async def get():
        return {"message": "FastAPI WebSocket Server is running (Dev mode)"}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            handled_rpc = False
            try:
                payload = json.loads(data)
                if isinstance(payload, dict) and "id" in payload and "func" in payload:
                    handled_rpc = True
                    func_name = payload.get("func")
                    params = payload.get("params", {}) or {}
                    if func_name in FUNCTIONS:
                        try:
                            result = FUNCTIONS[func_name](**params) if isinstance(params, dict) else FUNCTIONS[func_name]()
                            response = {"id": payload["id"], "result": result}
                        except Exception as exc:
                            response = {"id": payload["id"], "error": str(exc)}
                    else:
                        response = {"id": payload["id"], "error": f"Unknown function: {func_name}"}
                    await manager.send_personal_message(json.dumps(response), websocket)
            except json.JSONDecodeError:
                handled_rpc = False

            if not handled_rpc:
                await manager.send_personal_message(f"You wrote: {data}", websocket)
                await manager.broadcast(f"Client says: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        await manager.broadcast(f"Client left the chat")

if __name__ == "__main__":
    # Only enable reload in development mode
    reload = not IS_PRODUCTION
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=reload)

from fastapi import FastAPI
from pydantic import BaseModel
from agent.graph import agent_app
from agent.memory import get_memory, save_memory
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
    ],
    allow_credentials=True,
    allow_methods=["*"],        # allows POST, OPTIONS, etc.
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    user_id: str
    message: str

@app.post("/chat")
def chat(req: ChatRequest):
    save_memory(req.user_id, req.message)

    result = agent_app.invoke({
        "user_message": req.message
    })

    return {
        "response": result["response"],
        "intent": result["intent"],
        "confidence": result["confidence"],
        "memory": get_memory(req.user_id)
    }

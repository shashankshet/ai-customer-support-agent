# 🤖 AI Customer Support Agent (Agentic AI)

An autonomous AI-powered customer support agent that understands user intent, decides actions based on confidence, uses tools, creates tickets, escalates issues, and remembers conversations.

## 🔥 Features
- Intent classification
- Confidence-based decision making
- Tool usage (orders, tickets, knowledge)
- Conversation memory
- FastAPI backend
- LangGraph agent brain

## 🧠 Architecture
User → React UI → FastAPI → Agent Brain → Tools → Response

## 🛠 Tech Stack
- FastAPI
- LangGraph
- Python
- SQLite
- React (planned)

## 🚀 Run Locally

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

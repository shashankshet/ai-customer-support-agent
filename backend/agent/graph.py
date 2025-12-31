from typing import TypedDict, List
from langgraph.graph import StateGraph
from agent.tools import (
    knowledge_tool,
    order_lookup_tool,
    ticket_tool,
    escalation_tool
)

class AgentState(TypedDict):
    user_message: str
    intent: str
    confidence: float
    action: str
    response: str

def classify_intent(state: AgentState):
    msg = state["user_message"].lower()

    if "order" in msg:
        return {"intent": "order_status", "confidence": 0.85}
    if "help" in msg or "support" in msg:
        return {"intent": "support", "confidence": 0.9}
    if "complaint" in msg or "issue" in msg:
        return {"intent": "complaint", "confidence": 0.6}

    return {"intent": "unknown", "confidence": 0.4}

def decide_action(state: AgentState):
    if state["confidence"] > 0.75:
        return {"action": "answer"}
    elif state["intent"] == "order_status":
        return {"action": "tool"}
    else:
        return {"action": "ticket"}

def execute_action(state: AgentState):
    msg = state["user_message"]

    if state["action"] == "answer":
        return {"response": knowledge_tool(msg)}

    if state["action"] == "tool":
        order_id = int("".join(filter(str.isdigit, msg)))
        return {"response": order_lookup_tool(order_id)}

    if state["action"] == "ticket":
        return {"response": ticket_tool("demo@user.com", msg)}

    return {"response": escalation_tool()}

graph = StateGraph(AgentState)

graph.add_node("classify", classify_intent)
graph.add_node("decide", decide_action)
graph.add_node("act", execute_action)

graph.set_entry_point("classify")
graph.add_edge("classify", "decide")
graph.add_edge("decide", "act")

agent_app = graph.compile()

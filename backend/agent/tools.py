from db import get_order_status, create_ticket

def knowledge_tool(question: str):
    return "Our support hours are 9AM–6PM IST, Monday to Friday."

def order_lookup_tool(order_id: int):
    status = get_order_status(order_id)
    if status:
        return f"Order {order_id} is currently {status}."
    return "Order not found."

def ticket_tool(email: str, issue: str):
    ticket_id = create_ticket(email, issue)
    return f"Ticket #{ticket_id} has been created. Our team will contact you."

def escalation_tool():
    return "This issue has been escalated to a human agent."

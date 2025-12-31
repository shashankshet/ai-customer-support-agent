import sqlite3

conn = sqlite3.connect("support.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    user_email TEXT,
    status TEXT
)
""")

cursor.execute("""
CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_email TEXT,
    issue TEXT,
    status TEXT
)
""")

conn.commit()

def get_order_status(order_id: int):
    cursor.execute("SELECT status FROM orders WHERE id=?", (order_id,))
    row = cursor.fetchone()
    return row[0] if row else None

def create_ticket(email: str, issue: str):
    cursor.execute(
        "INSERT INTO tickets (user_email, issue, status) VALUES (?, ?, ?)",
        (email, issue, "OPEN")
    )
    conn.commit()
    return cursor.lastrowid

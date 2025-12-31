memory_store = {}

def get_memory(user_id: str):
    return memory_store.get(user_id, [])

def save_memory(user_id: str, message: str):
    memory_store.setdefault(user_id, []).append(message)

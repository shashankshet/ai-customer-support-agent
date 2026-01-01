import { useState } from "react";
import { sendMessage } from "../api";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const text = input;
    setInput("");

    setMessages((m) => [...m, { role: "user", text }]);
    setLoading(true);

    try {
      const data = await sendMessage("demo-user", text);
      setMessages((m) => [...m, { role: "agent", text: data.response }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
              AI
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                AI Support Agent
              </h1>
              <p className="text-xs text-gray-500">
                Online • Autonomous Assistant
              </p>
            </div>
          </div>

          <span className="h-2 w-2 rounded-full bg-green-500" />
        </div>

        {/* Messages */}
        <div className="flex-1 px-6 py-4 space-y-4 overflow-y-auto bg-slate-50">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] px-4 py-2 text-sm leading-relaxed shadow-sm ${
                  m.role === "user"
                    ? "bg-blue-600 text-white rounded-2xl rounded-br-md"
                    : "bg-white text-gray-800 rounded-2xl rounded-bl-md border"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border rounded-2xl px-4 py-2 text-sm text-gray-400 shadow-sm">
                AI is thinking<span className="animate-pulse">…</span>
              </div>
            </div>
          )}

          {messages.length === 0 && !loading && (
            <div className="text-center text-sm text-gray-400 mt-10">
              Ask about orders, issues, or support 👋
            </div>
          )}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t bg-white">
          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message…"
              className="flex-1 rounded-full border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-full text-sm font-medium"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

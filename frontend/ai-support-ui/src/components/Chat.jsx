import { useState } from "react";
import { sendMessage } from "../api";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const userId = "demo-user";

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", text: input }]);
    setLoading(true);

    const data = await sendMessage(userId, input);

    setMessages((prev) => [
      ...prev,
      {
        role: "agent",
        text: data.response,
        confidence: data.confidence,
      },
    ]);

    setInput("");
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow rounded p-4">
      <h1 className="text-xl font-bold mb-4">🤖 AI Customer Support Agent</h1>

      <div className="h-96 overflow-y-auto border p-3 mb-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-2 ${
              msg.role === "user" ? "text-right" : "text-left"
            }`}
          >
            <p
              className={`inline-block p-2 rounded ${
                msg.role === "user" ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              {msg.text}
            </p>

            {msg.confidence !== undefined && (
              <div className="text-xs text-gray-500 mt-1">
                Confidence: {(msg.confidence * 100).toFixed(0)}%
              </div>
            )}
          </div>
        ))}

        {loading && <p className="text-sm text-gray-400">Agent thinking...</p>}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded p-2"
          placeholder="Ask something..."
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

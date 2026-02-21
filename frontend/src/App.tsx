import { useChat } from "@ai-sdk/react";
import "./App.css";
import { TextStreamChatTransport } from "ai";
import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat({
    transport: new TextStreamChatTransport({
      api: "http://localhost:3000/api/chat",
    }),
  });

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto">
      {/* メッセージ領域 */}
      <div className="flex-1 overflow-auto p-4 space-y-2">
        {messages.map((message) => (
          <div
            key={message.id}
            className="whitespace-pre-wrap bg-white dark:bg-zinc-800 text-black dark:text-white p-4 rounded shadow"
          >
            {message.role === "user" ? "User: " : "AI: "}
            {message.parts.map((part, i) => {
              switch (part.type) {
                case "text":
                  return <div key={`${message.id}-${i}`}>{part.text}</div>;
              }
            })}
          </div>
        ))}
      </div>

      {/* インプット領域 */}
      <div className="mt-4 border-t border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage({ text: input });
            setInput("");
          }}
        >
          <input
            className="w-full bg-white dark:bg-zinc-800 text-black dark:text-white p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={input}
            placeholder="何か入力してください"
            onChange={(e) => setInput(e.currentTarget.value)}
          />
        </form>
      </div>
    </div>
  );
}

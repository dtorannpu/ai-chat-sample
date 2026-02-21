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
    <div>
      {/* メッセージ領域 */}
      <div>
        {messages.map((message) => (
          <div key={message.id}>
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
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage({ text: input });
            setInput("");
          }}
        >
          <input
            value={input}
            placeholder="何か入力してください"
            onChange={(e) => setInput(e.currentTarget.value)}
          />
        </form>
      </div>
    </div>
  );
}

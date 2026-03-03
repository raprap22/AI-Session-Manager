"use client";

import TypingIndicator from "./TypingIndicator";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  messages: Message[];
  loading: boolean;
}

export default function MessageList({ messages, loading }: Props) {
  return (
    <div className="space-y-4">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`p-3 rounded-xl max-w-xl ${
            message.role === "user"
              ? "ml-auto bg-blue-600 text-white"
              : "bg-gray-200 dark:bg-gray-700"
          }`}
        >
          {message.content}
        </div>
      ))}

      {loading && <TypingIndicator />}
    </div>
  );
}
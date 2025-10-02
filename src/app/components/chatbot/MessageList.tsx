// components/chatbot/MessageList.tsx
"use client";

import { useEffect, useRef } from "react";
import { useThemeColors } from "../../hooks/useThemeColors";
import { ChatMessage } from "../../types/chatbot";
import { MessageBubble } from "./MessageBubble";

interface MessageListProps {
  messages: ChatMessage[];
}

export function MessageList({ messages }: MessageListProps) {
  const colors = useThemeColors();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div
      className="flex-1 overflow-y-auto p-4 space-y-4"
      style={{ backgroundColor: colors.background.secondary }}
    >
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

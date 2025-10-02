// components/chatbot/MessageBubble.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import { ChatMessage } from "../../types/chatbot";
import { Bot, User } from "lucide-react";
import { TypingIndicator } from "./TypingIndicator";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const colors = useThemeColors();
  const isBot = message.type === "bot";

  return (
    <div
      className={`flex ${isBot ? "justify-start" : "justify-end"} space-x-2`}
    >
      {/* Bot Avatar */}
      {isBot && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: colors.button.primary.bg }}
        >
          <Bot size={16} style={{ color: colors.button.primary.text }} />
        </div>
      )}

      {/* Message Content */}
      <div className={`max-w-xs lg:max-w-md ${isBot ? "order-2" : "order-1"}`}>
        <div
          className={`px-4 py-2 rounded-lg ${
            isBot ? "rounded-bl-none" : "rounded-br-none"
          }`}
          style={{
            backgroundColor: isBot
              ? colors.card.backgroundElevated
              : colors.button.primary.bg,
            color: isBot ? colors.text.primary : colors.button.primary.text,
          }}
        >
          {message.isTyping ? (
            <TypingIndicator />
          ) : (
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {message.content}
            </div>
          )}
        </div>

        {/* Timestamp */}
        <div
          className={`text-xs mt-1 ${isBot ? "text-left" : "text-right"}`}
          style={{ color: colors.text.secondary }}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      {/* User Avatar */}
      {!isBot && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: colors.interactive.selected }}
        >
          <User size={16} style={{ color: colors.icon.accent }} />
        </div>
      )}
    </div>
  );
}

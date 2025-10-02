// components/chatbot/ChatInterface.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { useThemeColors } from "../../hooks/useThemeColors";
import { ChatSession, QuickReply } from "../../types/chatbot";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { QuickReplyButtons } from "./QuickReplyButtons";
import { X, Minimize2, MessageCircle, Bot } from "lucide-react";

interface ChatInterfaceProps {
  session: ChatSession | null;
  isMinimized: boolean;
  onSendMessage: (message: string) => void;
  onQuickReply: (quickReply: QuickReply) => void;
  onMinimize: () => void;
  onClose: () => void;
}

export function ChatInterface({
  session,
  isMinimized,
  onSendMessage,
  onQuickReply,
  onMinimize,
  onClose,
}: ChatInterfaceProps) {
  const colors = useThemeColors();
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!session) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-96 h-[500px]"
      }`}
    >
      <div
        className="h-full rounded-lg shadow-2xl border overflow-hidden flex flex-col"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-4 border-b"
          style={{
            backgroundColor: colors.button.primary.bg,
            borderColor: colors.card.border,
          }}
        >
          <div className="flex items-center space-x-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
            >
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">
                CTK Assistant
              </h3>
              {!isMinimized && (
                <p className="text-xs text-white opacity-90">
                  Online • Typically replies in a few seconds
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {!isMinimized && (
              <button
                onClick={onMinimize}
                className="w-6 h-6 rounded flex items-center justify-center hover:bg-white hover:bg-opacity-20 transition-colors duration-200"
              >
                <Minimize2 size={14} className="text-white" />
              </button>
            )}
            <button
              onClick={onClose}
              className="w-6 h-6 rounded flex items-center justify-center hover:bg-white hover:bg-opacity-20 transition-colors duration-200"
            >
              <X size={14} className="text-white" />
            </button>
          </div>
        </div>

        {/* Content - Only show when not minimized */}
        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-hidden">
              <MessageList messages={session.messages} />
            </div>

            {/* Quick Replies */}
            {session.messages.length > 0 &&
              session.messages[session.messages.length - 1].quickReplies && (
                <QuickReplyButtons
                  quickReplies={
                    session.messages[session.messages.length - 1].quickReplies!
                  }
                  onSelect={onQuickReply}
                />
              )}

            {/* Input */}
            <MessageInput
              value={inputValue}
              onChange={setInputValue}
              onSend={handleSend}
              onKeyPress={handleKeyPress}
              disabled={session.messages.some((m) => m.isTyping)}
            />
          </>
        )}
      </div>
    </div>
  );
}

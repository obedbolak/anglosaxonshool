// components/chatbot/Chatbot.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  ChatMessage,
  ChatSession,
  ChatbotState,
  QuickReply,
} from "../../types/chatbot";
import { ChatWidget } from "./ChatWidget";
import { ChatInterface } from "./ChatInterface";
import { useChatbot } from "../../hooks/useChatbot";
import { MessageCircle, X, Minimize2 } from "lucide-react";

export function Chatbot() {
  const colors = useThemeColors();
  const [state, setState] = useState<ChatbotState>("closed");
  const [session, setSession] = useState<ChatSession | null>(null);
  const { sendMessage, initializeSession } = useChatbot();

  const toggleChat = () => {
    if (state === "closed") {
      setState("open");
      if (!session) {
        const newSession = initializeSession();
        setSession(newSession);
      }
    } else {
      setState("closed");
    }
  };

  const minimizeChat = () => {
    setState("minimized");
  };

  const handleSendMessage = (message: string) => {
    if (!session) return;

    const updatedSession = sendMessage(session, message);
    setSession(updatedSession);
  };

  const handleQuickReply = (quickReply: QuickReply) => {
    if (!session) return;

    const updatedSession = sendMessage(session, quickReply.text, quickReply);
    setSession(updatedSession);
  };

  return (
    <>
      {/* Chat Widget Button */}
      {state === "closed" && <ChatWidget onClick={toggleChat} />}

      {/* Chat Interface */}
      {(state === "open" || state === "minimized") && (
        <ChatInterface
          session={session}
          isMinimized={state === "minimized"}
          onSendMessage={handleSendMessage}
          onQuickReply={handleQuickReply}
          onMinimize={minimizeChat}
          onClose={() => setState("closed")}
        />
      )}
    </>
  );
}

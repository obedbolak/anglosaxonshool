// components/chatbot/ChatWidget.tsx
"use client";

import { useState } from "react";
import { useThemeColors } from "../../hooks/useThemeColors";
import { MessageCircle, HelpCircle } from "lucide-react";

interface ChatWidgetProps {
  onClick: () => void;
}

export function ChatWidget({ onClick }: ChatWidgetProps) {
  const colors = useThemeColors();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {isHovered && (
        <div
          className="absolute bottom-full right-0 mb-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg"
          style={{
            backgroundColor: colors.card.background,
            color: colors.text.primary,
            border: `1px solid ${colors.card.border}`,
          }}
        >
          Need help? Chat with us!
          <div
            className="absolute top-full right-4 w-0 h-0"
            style={{
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: `6px solid ${colors.card.border}`,
            }}
          />
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        style={{
          backgroundColor: colors.button.primary.bg,
          color: colors.button.primary.text,
        }}
      >
        <MessageCircle size={24} className="mx-auto" />

        {/* Pulse Animation */}
        <div
          className="absolute inset-0 rounded-full animate-ping"
          style={{
            backgroundColor: colors.button.primary.bg,
            opacity: 0.75,
          }}
        />

        {/* Notification Badge */}
        <div
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold"
          style={{
            backgroundColor: colors.status.error,
            color: "white",
          }}
        >
          !
        </div>
      </button>

      {/* Help Icon Animation */}
      <div className="absolute -bottom-2 -left-2">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center animate-bounce"
          style={{
            backgroundColor: colors.status.success,
            color: "white",
          }}
        >
          <HelpCircle size={14} />
        </div>
      </div>
    </div>
  );
}

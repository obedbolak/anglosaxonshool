// components/chatbot/TypingIndicator.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";

export function TypingIndicator() {
  const colors = useThemeColors();

  return (
    <div className="flex items-center space-x-1">
      <span className="text-sm" style={{ color: colors.text.secondary }}>
        Typing
      </span>
      <div className="flex space-x-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full animate-pulse"
            style={{
              backgroundColor: colors.text.secondary,
              animationDelay: `${i * 0.2}s`,
              animationDuration: "1s",
            }}
          />
        ))}
      </div>
    </div>
  );
}

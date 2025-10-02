// components/chatbot/QuickReplyButtons.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import { QuickReply } from "../../types/chatbot";

interface QuickReplyButtonsProps {
  quickReplies: QuickReply[];
  onSelect: (quickReply: QuickReply) => void;
}

export function QuickReplyButtons({
  quickReplies,
  onSelect,
}: QuickReplyButtonsProps) {
  const colors = useThemeColors();

  return (
    <div
      className="p-4 border-t"
      style={{
        backgroundColor: colors.background.secondary,
        borderColor: colors.border.secondary,
      }}
    >
      <div className="flex flex-wrap gap-2">
        {quickReplies.map((reply) => (
          <button
            key={reply.id}
            onClick={() => onSelect(reply)}
            className="px-3 py-2 rounded-full text-sm font-medium transition-colors duration-200 hover:scale-105"
            style={{
              backgroundColor: colors.interactive.selected,
              color: colors.text.primary,
              border: `1px solid ${colors.border.primary}`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.button.primary.bg;
              e.currentTarget.style.color = colors.button.primary.text;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor =
                colors.interactive.selected;
              e.currentTarget.style.color = colors.text.primary;
            }}
          >
            {reply.text}
          </button>
        ))}
      </div>
    </div>
  );
}

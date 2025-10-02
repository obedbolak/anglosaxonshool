// components/chatbot/MessageInput.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import { Send, Paperclip } from "lucide-react";

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  disabled?: boolean;
}

export function MessageInput({
  value,
  onChange,
  onSend,
  onKeyPress,
  disabled,
}: MessageInputProps) {
  const colors = useThemeColors();

  return (
    <div
      className="p-4 border-t"
      style={{ borderColor: colors.border.secondary }}
    >
      <div className="flex items-end space-x-2">
        <div className="flex-1 relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={onKeyPress}
            placeholder="Type your message..."
            disabled={disabled}
            rows={1}
            className="w-full px-3 py-2 pr-10 rounded-lg border resize-none focus:outline-none focus:ring-2 transition-colors duration-200"
            style={{
              backgroundColor: colors.input.background,
              borderColor: colors.input.border,
              color: colors.input.text,
              maxHeight: "100px",
            }}
            onFocus={(e) => {
              e.currentTarget.style.backgroundColor =
                colors.input.backgroundFocus;
              e.currentTarget.style.borderColor = colors.input.borderFocus;
            }}
            onBlur={(e) => {
              e.currentTarget.style.backgroundColor = colors.input.background;
              e.currentTarget.style.borderColor = colors.input.border;
            }}
          />

          {/* Attachment Button */}
          <button
            className="absolute bottom-2 right-2 p-1 rounded transition-colors duration-200"
            style={{ color: colors.icon.secondary }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = colors.icon.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = colors.icon.secondary;
            }}
          >
            <Paperclip size={16} />
          </button>
        </div>

        {/* Send Button */}
        <button
          onClick={onSend}
          disabled={disabled || !value.trim()}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: colors.button.primary.bg,
            color: colors.button.primary.text,
          }}
          onMouseEnter={(e) => {
            if (!disabled && value.trim()) {
              e.currentTarget.style.backgroundColor =
                colors.button.primary.bgHover;
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = colors.button.primary.bg;
          }}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}

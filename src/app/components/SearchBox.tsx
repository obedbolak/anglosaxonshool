// components/SearchBox.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useThemeColors } from "../hooks/useThemeColors";
import { Search } from "lucide-react";

interface SearchBoxProps {
  placeholder?: string;
  className?: string;
}

export function SearchBox({
  placeholder = "Search...",
  className = "",
}: SearchBoxProps) {
  const colors = useThemeColors();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // Redirect to search results page
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className="relative">
        <Search
          size={20}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
          style={{ color: colors.icon.secondary }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2"
          style={{
            backgroundColor: colors.input.background,
            borderColor: colors.input.border,
            color: colors.input.text,
            boxShadow: `0 0 0 2px transparent`,
          }}
          onFocus={(e) => {
            e.currentTarget.style.backgroundColor =
              colors.input.backgroundFocus;
            e.currentTarget.style.borderColor = colors.input.borderFocus;
            e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.input.borderFocus}25`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.backgroundColor = colors.input.background;
            e.currentTarget.style.borderColor = colors.input.border;
            e.currentTarget.style.boxShadow = `0 0 0 2px transparent`;
          }}
        />
        {query && (
          <button
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 px-3 py-1 rounded text-xs font-medium transition-colors duration-200"
            style={{
              backgroundColor: colors.button.primary.bg,
              color: colors.button.primary.text,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor =
                colors.button.primary.bgHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = colors.button.primary.bg;
            }}
          >
            Search
          </button>
        )}
      </div>
    </form>
  );
}

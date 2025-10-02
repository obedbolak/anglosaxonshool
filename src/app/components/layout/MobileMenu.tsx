// components/layout/MobileMenu.tsx
"use client";

import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import { AccountDropdown } from "./AccountDropdown";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navigationLinks: Array<{ href: string; label: string }>;
}

export function MobileMenu({
  isOpen,
  onClose,
  navigationLinks,
}: MobileMenuProps) {
  const colors = useThemeColors();

  if (!isOpen) return null;

  return (
    <div
      className="lg:hidden border-t"
      style={{
        backgroundColor: colors.nav.background,
        borderColor: colors.nav.border,
      }}
    >
      <div className="px-4 py-4 space-y-3">
        {/* Navigation Links */}
        <nav className="space-y-1">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              style={{ color: colors.nav.linkText }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.nav.linkBackgroundHover;
                e.currentTarget.style.color = colors.nav.linkTextHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = colors.nav.linkText;
              }}
              onClick={onClose}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Account Section */}
        <div
          className="pt-3 border-t"
          style={{ borderColor: colors.border.secondary }}
        >
          <AccountDropdown />
        </div>
      </div>
    </div>
  );
}

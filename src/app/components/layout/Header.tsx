// components/layout/Header.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useThemeColors } from "../../hooks/useThemeColors";
import { ThemeToggle } from "../../components/ThemeToggle";
import { AccountDropdown } from "./AccountDropdown";
import { MobileMenu } from "./MobileMenu";
import { Menu, X } from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";
import { useTheme } from "../../contexts/ThemeContext";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const colors = useThemeColors();
  const { isDark, isLight } = useTheme();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: colors.nav.backgroundMobile,
        borderColor: colors.nav.border,
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-30 h-30 lg:w-12 lg:h-12 rounded-full overflow-hidden">
                <Image
                  src={`${
                    isDark
                      ? PLACEHOLDER_IMAGES.logodark
                      : PLACEHOLDER_IMAGES.logoLight
                  }`}
                  alt="School Logo"
                  fill
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg lg:text-xl font-bold transition-colors duration-200"
                  style={{ color: colors.text.primary }}
                >
                  Christ the King Anglo-Saxon
                </span>
                <span
                  className="text-xs lg:text-sm font-medium hidden sm:block"
                  style={{ color: colors.text.secondary }}
                >
                  Excellence in Education
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationLinks.map((link) => {
              const isActive = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative"
                  style={{
                    color: isActive
                      ? colors.nav.linkTextHover
                      : colors.nav.linkText,
                    backgroundColor: isActive
                      ? colors.nav.linkBackgroundHover
                      : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor =
                        colors.nav.linkBackgroundHover;
                      e.currentTarget.style.color = colors.nav.linkTextHover;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = colors.nav.linkText;
                    }
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ backgroundColor: colors.nav.linkTextHover }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Section: Theme Toggle, Account, Mobile Menu */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Account Dropdown - Hidden on mobile */}
            <div className="hidden lg:block">
              <AccountDropdown />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-md transition-colors duration-200"
              style={{
                color: colors.text.primary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.interactive.hover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navigationLinks={navigationLinks}
      />
    </header>
  );
}

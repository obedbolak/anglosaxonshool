// components/layout/AccountDropdown.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  User,
  LogIn,
  UserPlus,
  Settings,
  LogOut,
  BookOpen,
} from "lucide-react";

// Mock user state - replace with your actual auth logic
const mockUser = null; // Set to user object when logged in

export function AccountDropdown() {
  const colors = useThemeColors();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const guestMenuItems = [
    { href: "/login", label: "Login", icon: LogIn },
    { href: "/register", label: "Register", icon: UserPlus },
    { href: "/student-portal", label: "Student Portal", icon: BookOpen },
  ];

  const userMenuItems = [
    { href: "/dashboard", label: "Dashboard", icon: BookOpen },
    { href: "/profile", label: "Profile", icon: Settings },
    { href: "/logout", label: "Logout", icon: LogOut },
  ];

  const menuItems = mockUser ? userMenuItems : guestMenuItems;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Account Button */}
      <button
        onClick={toggleDropdown}
        className="flex items-center space-x-2 px-3 py-2 rounded-md transition-colors duration-200"
        style={{
          backgroundColor: isOpen ? colors.interactive.active : "transparent",
          color: colors.text.primary,
        }}
        onMouseEnter={(e) => {
          if (!isOpen) {
            e.currentTarget.style.backgroundColor = colors.interactive.hover;
          }
        }}
        onMouseLeave={(e) => {
          if (!isOpen) {
            e.currentTarget.style.backgroundColor = "transparent";
          }
        }}
        aria-label="Account menu"
        aria-expanded={isOpen}
      >
        <User size={20} />
        <span className="text-sm font-medium hidden md:block">
          {mockUser ? "My Account" : "Account"}
        </span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-lg shadow-lg border backdrop-blur-sm z-50"
          style={{
            backgroundColor: colors.card.background,
            borderColor: colors.border.primary,
            boxShadow: `0 10px 25px ${colors.card.shadow}`,
          }}
        >
          <div className="py-1">
            {mockUser && (
              <>
                <div
                  className="px-4 py-3 border-b"
                  style={{ borderColor: colors.border.secondary }}
                >
                  <p
                    className="text-sm font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    John Doe
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: colors.text.secondary }}
                  >
                    john.doe@student.eduvista.edu
                  </p>
                </div>
              </>
            )}

            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center px-4 py-2 text-sm transition-colors duration-200"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.hover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
                onClick={() => setIsOpen(false)}
              >
                <item.icon size={16} className="mr-3" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

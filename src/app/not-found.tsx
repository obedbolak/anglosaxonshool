// app/not-found.tsx - Fixed version
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useThemeColors } from "./hooks/useThemeColors";
import { SearchBox } from "./components/SearchBox";
import {
  Home,
  BookOpen,
  Users,
  Phone,
  ArrowLeft,
  Search,
  GraduationCap,
  MapPin,
} from "lucide-react";

const quickLinks = [
  {
    href: "/",
    label: "Home",
    icon: Home,
    description: "Return to our homepage",
  },
  {
    href: "/academics",
    label: "Academics",
    icon: BookOpen,
    description: "Explore our academic programs",
  },
  {
    href: "/admissions",
    label: "Admissions",
    icon: GraduationCap,
    description: "Learn about enrollment",
  },
  {
    href: "/about",
    label: "About Us",
    icon: Users,
    description: "Discover our school story",
  },
  {
    href: "/contact",
    label: "Contact",
    icon: Phone,
    description: "Get in touch with us",
  },
  {
    href: "/campus-life",
    label: "Campus Life",
    icon: MapPin,
    description: "Explore student life",
  },
];

const helpfulResources = [
  { href: "/student-portal", label: "Student Portal" },
  { href: "/parent-portal", label: "Parent Portal" },
  { href: "/academic-calendar", label: "Academic Calendar" },
  { href: "/course-catalog", label: "Course Catalog" },
  { href: "/news", label: "Latest News" },
];

export default function NotFound() {
  const colors = useThemeColors();
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);
  const [autoRedirect, setAutoRedirect] = useState(true);

  // Auto redirect countdown - FIXED: Separated navigation from state update
  useEffect(() => {
    if (!autoRedirect) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        // Only update the countdown, don't navigate here
        if (prev <= 1) {
          return 0; // Set to 0 when done
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [autoRedirect]);

  // Separate effect to handle navigation when countdown reaches 0
  useEffect(() => {
    if (countdown === 0 && autoRedirect) {
      // Use setTimeout to ensure this runs after the render cycle
      const timeout = setTimeout(() => {
        router.push("/");
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [countdown, autoRedirect, router]);

  const handleStopRedirect = () => {
    setAutoRedirect(false);
  };

  return (
    <div
      className="min-h-[calc(100vh-80px)] flex flex-col"
      style={{ backgroundColor: colors.background.primary }}
    >
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* 404 Animation/Illustration */}
          <div className="mb-8">
            <div className="relative w-64 h-64 mx-auto mb-6">
              {/* You can replace this with an actual illustration */}
              <div
                className="w-full h-full rounded-full flex items-center justify-center text-8xl font-bold"
                style={{
                  backgroundColor: colors.background.accent,
                  color: colors.text.cream,
                }}
              >
                404
              </div>
              {/* Floating elements for visual interest */}
              <div
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center animate-bounce"
                style={{ backgroundColor: colors.button.primary.bg }}
              >
                <BookOpen
                  size={24}
                  style={{ color: colors.button.primary.text }}
                />
              </div>
              <div
                className="absolute -bottom-2 -left-6 w-10 h-10 rounded-full flex items-center justify-center animate-pulse"
                style={{ backgroundColor: colors.status.warning }}
              >
                <GraduationCap
                  size={20}
                  style={{ color: colors.button.primary.text }}
                />
              </div>
            </div>
          </div>

          {/* Main Message */}
          <div className="mb-8">
            <h1
              className="text-4xl md:text-6xl font-bold mb-4"
              style={{ color: colors.text.primary }}
            >
              Oops! Page Not Found
            </h1>
            <p
              className="text-lg md:text-xl mb-6 max-w-2xl mx-auto leading-relaxed"
              style={{ color: colors.text.secondary }}
            >
              It looks like you've wandered off the academic path! The page
              you're looking for doesn't exist or has been moved to a different
              location.
            </p>

            {/* Fun school-themed message */}
            <div
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium"
              style={{
                backgroundColor: colors.status.infoBg,
                color: colors.status.infoText,
                border: `1px solid ${colors.status.infoBorder}`,
              }}
            >
              <Search size={16} className="mr-2" />
              Don't worry, even the best students get lost sometimes!
            </div>
          </div>

          {/* Auto Redirect Notice */}
          {autoRedirect && countdown > 0 && (
            <div
              className="mb-8 p-4 rounded-lg"
              style={{
                backgroundColor: colors.status.warningBg,
                border: `1px solid ${colors.status.warningBorder}`,
              }}
            >
              <p
                className="text-sm font-medium"
                style={{ color: colors.status.warningText }}
              >
                Redirecting to homepage in {countdown} seconds...
              </p>
              <button
                onClick={handleStopRedirect}
                className="mt-2 text-xs underline hover:no-underline"
                style={{ color: colors.status.warningText }}
              >
                Cancel auto-redirect
              </button>
            </div>
          )}

          {/* Search Box */}
          <div className="mb-12 max-w-md mx-auto">
            <SearchBox placeholder="Search our website..." />
          </div>

          {/* Quick Navigation */}
          <div className="mb-12">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ color: colors.text.primary }}
            >
              Where would you like to go?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group p-6 rounded-lg border transition-all duration-200 hover:shadow-lg"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.card.backgroundElevated;
                    e.currentTarget.style.borderColor = colors.card.borderHover;
                    e.currentTarget.style.boxShadow = `0 10px 25px ${colors.card.shadowHover}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.card.background;
                    e.currentTarget.style.borderColor = colors.card.border;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200"
                      style={{ backgroundColor: colors.interactive.selected }}
                    >
                      <link.icon
                        size={24}
                        style={{ color: colors.icon.accent }}
                      />
                    </div>
                    <h3
                      className="font-semibold mb-2"
                      style={{ color: colors.text.primary }}
                    >
                      {link.label}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {link.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Go Back Button */}
          <div className="mb-8">
            <button
              onClick={() => router.back()}
              className="inline-flex items-center px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              style={{
                backgroundColor: colors.button.secondary.bg,
                color: colors.button.secondary.text,
                border: `1px solid ${colors.button.secondary.border}`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.button.secondary.bgHover;
                e.currentTarget.style.borderColor =
                  colors.button.secondary.borderHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.button.secondary.bg;
                e.currentTarget.style.borderColor =
                  colors.button.secondary.border;
              }}
            >
              <ArrowLeft size={20} className="mr-2" />
              Go Back
            </button>
          </div>
        </div>
      </div>

      {/* Additional Resources Section */}
      <div
        className="border-t py-12"
        style={{
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.primary,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3
              className="text-xl font-bold mb-4"
              style={{ color: colors.text.primary }}
            >
              Popular Resources
            </h3>
            <p className="text-sm" style={{ color: colors.text.secondary }}>
              Here are some frequently visited pages that might help you find
              what you're looking for.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {helpfulResources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                style={{
                  backgroundColor: colors.interactive.selected,
                  color: colors.text.primary,
                  border: `1px solid ${colors.border.cream}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.button.primary.bg;
                  e.currentTarget.style.color = colors.button.primary.text;
                  e.currentTarget.style.borderColor =
                    colors.button.primary.border;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.selected;
                  e.currentTarget.style.color = colors.text.primary;
                  e.currentTarget.style.borderColor = colors.border.cream;
                }}
              >
                {resource.label}
              </Link>
            ))}
          </div>

          {/* Contact Support */}
          <div className="text-center mt-8">
            <p
              className="text-sm mb-4"
              style={{ color: colors.text.secondary }}
            >
              Still can't find what you're looking for?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              style={{
                backgroundColor: colors.button.primary.bg,
                color: colors.button.primary.text,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.button.primary.bgHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.button.primary.bg;
              }}
            >
              <Phone size={20} className="mr-2" />
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

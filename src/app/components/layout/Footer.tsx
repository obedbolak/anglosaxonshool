// components/layout/Footer.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";
import { useTheme } from "../../contexts/ThemeContext";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academic Programs" },
  { href: "/admissions", label: "Admissions" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/athletics", label: "Athletics" },
  { href: "/library", label: "Library" },
];

const studentResources = [
  { href: "/student-portal", label: "Student Portal" },
  { href: "/course-catalog", label: "Course Catalog" },
  { href: "/academic-calendar", label: "Academic Calendar" },
  { href: "/financial-aid", label: "Financial Aid" },
  { href: "/career-services", label: "Career Services" },
  { href: "/counseling", label: "Counseling Services" },
];

const parentResources = [
  { href: "/parent-portal", label: "Parent Portal" },
  { href: "/pta", label: "PTA Information" },
  { href: "/school-policies", label: "School Policies" },
  { href: "/transportation", label: "Transportation" },
  { href: "/lunch-program", label: "Lunch Program" },
  { href: "/emergency-procedures", label: "Emergency Procedures" },
];

const socialLinks = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
];

export function Footer() {
  const colors = useThemeColors();
  const { isDark, isLight } = useTheme();

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: colors.background.secondary,
        borderColor: colors.border.primary,
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* School Info */}
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative w-10 h-10  rounded-full overflow-hidden">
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
                <div>
                  <h3
                    className="text-lg font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    CKC School
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Excellence in Education
                  </p>
                </div>
              </div>

              <p
                className="text-sm mb-6 leading-relaxed"
                style={{ color: colors.text.secondary }}
              >
                Committed to providing exceptional education and fostering the
                growth of tomorrow's leaders through innovative learning
                experiences.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: colors.icon.primary }}
                  />
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Nkolfoulou-Soa,
                    <br />
                    Yaounde, Cameroon
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={16} style={{ color: colors.icon.primary }} />
                  <a
                    href="tel:+1234567890"
                    className="text-sm transition-colors duration-200"
                    style={{ color: colors.text.secondary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = colors.text.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.secondary;
                    }}
                  >
                    +1 (234) 567-8900
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={16} style={{ color: colors.icon.primary }} />
                  <a
                    href="mailto:info@eduvista.edu"
                    className="text-sm transition-colors duration-200"
                    style={{ color: colors.text.secondary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = colors.text.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.secondary;
                    }}
                  >
                    info@eduvista.edu
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="text-sm font-semibold mb-6 uppercase tracking-wider"
                style={{ color: colors.text.primary }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: colors.text.secondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.text.accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.text.secondary;
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Student Resources */}
            <div>
              <h4
                className="text-sm font-semibold mb-6 uppercase tracking-wider"
                style={{ color: colors.text.primary }}
              >
                Student Resources
              </h4>
              <ul className="space-y-3">
                {studentResources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: colors.text.secondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.text.accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.text.secondary;
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Parent Resources */}
            <div>
              <h4
                className="text-sm font-semibold mb-6 uppercase tracking-wider"
                style={{ color: colors.text.primary }}
              >
                Parent Resources
              </h4>
              <ul className="space-y-3">
                {parentResources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: colors.text.secondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.text.accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.text.secondary;
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className="py-6 border-t"
          style={{ borderColor: colors.border.secondary }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-sm" style={{ color: colors.text.secondary }}>
              © {new Date().getFullYear()} EduVista School. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span
                className="text-sm font-medium mr-2"
                style={{ color: colors.text.secondary }}
              >
                Follow us:
              </span>
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full transition-colors duration-200"
                  style={{ color: colors.icon.secondary }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.interactive.hover;
                    e.currentTarget.style.color = colors.icon.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = colors.icon.secondary;
                  }}
                  aria-label={`Follow us on ${social.label}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-4">
              <Link
                href="/privacy-policy"
                className="text-sm transition-colors duration-200"
                style={{ color: colors.text.secondary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.text.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.secondary;
                }}
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-sm transition-colors duration-200"
                style={{ color: colors.text.secondary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.text.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.secondary;
                }}
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

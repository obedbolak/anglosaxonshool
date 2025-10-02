// components/home/CallToActionSection.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

export function CallToActionSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: colors.gradient.primary }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ color: colors.text.primary }}
            >
              Ready to Begin Your Journey at{" "}
              <span style={{ color: colors.text.cream }}>
                Christ the King Anglo-Saxon?
              </span>
            </h2>

            <p
              className="text-lg leading-relaxed mb-8"
              style={{ color: colors.text.secondary }}
            >
              Join hundreds of successful students who have discovered their
              potential and achieved their dreams through our comprehensive
              boarding education. Your future of excellence starts here.
            </p>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.status.success }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: colors.text.primary }}
                >
                  98% WAEC Pass Rate
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.status.success }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: colors.text.primary }}
                >
                  100% University Placement
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.status.success }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: colors.text.primary }}
                >
                  Safe Boarding Environment
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.status.success }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: colors.text.primary }}
                >
                  Character Development
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/apply"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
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
                Apply Now
                <ArrowRight size={24} className="ml-2" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold text-lg border-2 transition-all duration-200"
                style={{
                  backgroundColor: "transparent",
                  color: colors.text.primary,
                  borderColor: colors.border.primary,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.hover;
                  e.currentTarget.style.borderColor = colors.border.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = colors.border.primary;
                }}
              >
                Schedule a Visit
              </Link>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Phone size={16} style={{ color: colors.icon.accent }} />
                <span style={{ color: colors.text.secondary }}>
                  +234 801 234 5678
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} style={{ color: colors.icon.accent }} />
                <span style={{ color: colors.text.secondary }}>
                  info@ctkanglosaxon.edu.ng
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} style={{ color: colors.icon.accent }} />
                <span style={{ color: colors.text.secondary }}>
                  Lagos, Nigeria
                </span>
              </div>
            </div>
          </div>

          {/* Right Content - Student Success Stories */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src={PLACEHOLDER_IMAGES.studentsSuccess} // Add a relevant image
                alt="Successful students at graduation"
                fill
                className="object-cover"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <div
                  className="p-4 rounded-lg backdrop-blur-sm"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.9)" }}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="relative w-10 h-10">
                      <Image
                        src={PLACEHOLDER_IMAGES.studyRoom} // Add a relevant student photo
                        alt="Student"
                        fill
                        className="object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <h4
                        className="font-bold text-sm"
                        style={{ color: colors.text.primary }}
                      >
                        Adaora Okafor
                      </h4>
                      <p
                        className="text-xs"
                        style={{ color: colors.text.secondary }}
                      >
                        Class of 2022, Now at University of Lagos
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-xs italic"
                    style={{ color: colors.text.secondary }}
                  >
                    "CTK Anglo-Saxon gave me the foundation I needed to excel.
                    The boarding experience taught me independence and the
                    academic program prepared me perfectly for university."
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="absolute -top-6 -right-6">
              <div
                className="p-4 rounded-lg shadow-lg"
                style={{
                  backgroundColor: colors.card.background,
                  border: `1px solid ${colors.card.border}`,
                }}
              >
                <div className="text-center">
                  <div
                    className="text-2xl font-bold"
                    style={{ color: colors.text.accent }}
                  >
                    500+
                  </div>
                  <div
                    className="text-xs font-medium"
                    style={{ color: colors.text.secondary }}
                  >
                    Successful Graduates
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6">
              <div
                className="p-4 rounded-lg shadow-lg"
                style={{
                  backgroundColor: colors.card.background,
                  border: `1px solid ${colors.card.border}`,
                }}
              >
                <div className="text-center">
                  <div
                    className="text-2xl font-bold"
                    style={{ color: colors.text.accent }}
                  >
                    15+
                  </div>
                  <div
                    className="text-xs font-medium"
                    style={{ color: colors.text.secondary }}
                  >
                    Years of Excellence
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div
          className="mt-16 p-6 rounded-xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundElevated,
            borderColor: colors.card.border,
          }}
        >
          <p
            className="text-lg font-semibold mb-2"
            style={{ color: colors.text.primary }}
          >
            🎓 Admissions for 2025/2026 Academic Session Now Open!
          </p>
          <p className="text-sm" style={{ color: colors.text.secondary }}>
            Limited spaces available. Apply early to secure your place in our
            next cohort of future leaders.
          </p>
        </div>
      </div>
    </section>
  );
}

// components/home/HeroSection.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { GraduationCap, Users, Award, ArrowRight } from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

const stats = [
  { number: "500+", label: "Students", icon: Users },
  { number: "15+", label: "Years of Excellence", icon: Award },
  { number: "100%", label: "University Placement", icon: GraduationCap },
];

export function HeroSection() {
  const colors = useThemeColors();

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: colors.gradient.hero }}
    >
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={PLACEHOLDER_IMAGES.logo}
          alt="Christ the King Anglo-Saxon Boarding College Campus"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: colors.status.infoBg,
                  color: colors.status.infoText,
                  border: `1px solid ${colors.status.infoBorder}`,
                }}
              >
                ✨ Excellence in Education Since 2008
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ color: colors.text.primary }}
            >
              Welcome to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Christ the King
              </span>{" "}
              Anglo-Saxon Boarding College
            </h1>

            <p
              className="text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              style={{ color: colors.text.secondary }}
            >
              Nurturing young minds through academic excellence, character
              development, and spiritual growth in a supportive boarding
              environment that prepares students for success in higher education
              and life.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                href="/admissions"
                className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105"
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
                <ArrowRight size={20} className="ml-2" />
              </Link>

              <Link
                href="/virtual-tour"
                className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg border-2 transition-all duration-200"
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
                Virtual Tour
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start mb-2">
                    <stat.icon
                      size={24}
                      style={{ color: colors.icon.accent }}
                      className="mr-2"
                    />
                  </div>
                  <div
                    className="text-2xl md:text-3xl font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    {stat.number}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: colors.text.secondary }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image Gallery */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 rounded-lg overflow-hidden">
                  <Image
                    src={PLACEHOLDER_IMAGES.studentsStudying}
                    alt="Students studying"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src={PLACEHOLDER_IMAGES.scienceLab}
                    alt="Boarding facilities"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src={PLACEHOLDER_IMAGES.sportsActivities}
                    alt="Sports activities"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-lg overflow-hidden">
                  <Image
                    src={PLACEHOLDER_IMAGES.graduationCeremony}
                    alt="Graduation ceremony"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div
          className="w-6 h-10 border-2 rounded-full flex justify-center"
          style={{ borderColor: colors.border.accent }}
        >
          <div
            className="w-1 h-3 rounded-full mt-2 animate-pulse"
            style={{ backgroundColor: colors.icon.accent }}
          />
        </div>
      </div>
    </section>
  );
}

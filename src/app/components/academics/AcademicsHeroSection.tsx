// components/academics/AcademicsHeroSection.tsx
"use client";

import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { BookOpen, GraduationCap, Award, Users } from "lucide-react";

const academicStats = [
  { icon: Award, label: "GCE O Level Pass Rate", value: "98%" },
  { icon: GraduationCap, label: "A Level Excellence", value: "95%" },
  { icon: Users, label: "University Placement", value: "100%" },
  { icon: BookOpen, label: "Subject Offerings", value: "18+" },
];

export function AcademicsHeroSection() {
  const colors = useThemeColors();

  return (
    <section
      className="relative py-20 lg:py-32 overflow-hidden"
      style={{ background: colors.gradient.hero }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop&crop=center"
          alt="Students in academic excellence"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-6">
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: colors.status.infoBg,
                  color: colors.status.infoText,
                  border: `1px solid ${colors.status.infoBorder}`,
                }}
              >
                Academic Excellence in Cameroon
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ color: colors.text.primary }}
            >
              Preparing Students for{" "}
              <span style={{ color: colors.text.cream }}>Global Success</span>
            </h1>

            <p
              className="text-lg md:text-xl mb-8 leading-relaxed"
              style={{ color: colors.text.secondary }}
            >
              Our rigorous academic program follows the Cameroon educational
              system, preparing students for GCE O and A Level examinations
              while fostering critical thinking, creativity, and global
              citizenship.
            </p>

            {/* Academic Highlights */}
            <div className="space-y-4 mb-8">
              {[
                "GCE O and A Level preparation",
                "University placement in Cameroon and internationally",
                "Bilingual education (English & French)",
                "STEM and humanities excellence",
                "Character and leadership development",
              ].map((highlight, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.status.success }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {academicStats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start mb-2">
                    <stat.icon
                      size={24}
                      style={{ color: colors.icon.accent }}
                    />
                  </div>
                  <div
                    className="text-2xl font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-medium"
                    style={{ color: colors.text.secondary }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Academic Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-40 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop"
                    alt="Modern classroom"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=200&fit=crop"
                    alt="Science laboratory"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop"
                    alt="Library study"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-40 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop"
                    alt="Academic achievement"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// components/home/AcademicExcellenceSection.tsx
"use client";

import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  BookOpen,
  Microscope,
  Calculator,
  Globe,
  Palette,
  Trophy,
  ArrowRight,
} from "lucide-react";

const subjects = [
  {
    icon: BookOpen,
    title: "English & Literature",
    description: "Comprehensive language and literary studies",
    color: "#3B82F6",
  },
  {
    icon: Calculator,
    title: "Mathematics",
    description: "Advanced mathematical concepts and applications",
    color: "#10B981",
  },
  {
    icon: Microscope,
    title: "Sciences",
    description: "Physics, Chemistry, Biology, and Computer Science",
    color: "#8B5CF6",
  },
  {
    icon: Globe,
    title: "Social Studies",
    description: "History, Geography, Economics, and Civics",
    color: "#F59E0B",
  },
  {
    icon: Palette,
    title: "Arts & Culture",
    description: "Visual arts, music, and cultural studies",
    color: "#EF4444",
  },
  {
    icon: Trophy,
    title: "Physical Education",
    description: "Sports, fitness, and wellness programs",
    color: "#06B6D4",
  },
];

const achievements = [
  { metric: "98%", label: "WAEC Pass Rate" },
  { metric: "95%", label: "University Admission" },
  { metric: "15+", label: "Subject Offerings" },
  { metric: "12:1", label: "Student-Teacher Ratio" },
];

export function AcademicExcellenceSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.primary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-wider"
            style={{ color: colors.text.accent }}
          >
            Academic Programs
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Excellence in{" "}
            <span style={{ color: colors.text.cream }}>Education</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our comprehensive curriculum is designed to challenge students
            academically while developing critical thinking, creativity, and
            problem-solving skills essential for success in the 21st century.
          </p>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border transition-all duration-300 hover:shadow-lg cursor-pointer"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.card.backgroundElevated;
                e.currentTarget.style.borderColor = colors.card.borderHover;
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.card.background;
                e.currentTarget.style.borderColor = colors.card.border;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${subject.color}15` }}
              >
                <subject.icon size={24} style={{ color: subject.color }} />
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: colors.text.primary }}
              >
                {subject.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: colors.text.secondary }}
              >
                {subject.description}
              </p>
            </div>
          ))}
        </div>

        {/* Achievement Stats */}
        <div
          className="rounded-2xl p-8 border"
          style={{
            backgroundColor: colors.card.backgroundElevated,
            borderColor: colors.card.border,
          }}
        >
          <div className="text-center mb-8">
            <h3
              className="text-2xl font-bold mb-2"
              style={{ color: colors.text.primary }}
            >
              Our Academic Achievements
            </h3>
            <p className="text-sm" style={{ color: colors.text.secondary }}>
              Results that speak for themselves
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: colors.text.accent }}
                >
                  {achievement.metric}
                </div>
                <div
                  className="text-sm font-medium"
                  style={{ color: colors.text.secondary }}
                >
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/academics"
            className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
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
            Explore Our Curriculum
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}

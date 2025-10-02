// components/about/MissionVisionSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import { Target, Eye, Heart, Lightbulb } from "lucide-react";

export function MissionVisionSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.secondary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{ color: colors.text.primary }}
          >
            Our <span style={{ color: colors.text.cream }}>Purpose</span> &
            Vision
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Guided by Christian values and academic excellence, we are committed
            to developing future leaders who will make positive contributions to
            society.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mission */}
          <div
            className="p-8 rounded-2xl border"
            style={{
              backgroundColor: colors.card.background,
              borderColor: colors.card.border,
            }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: colors.status.infoBg }}
              >
                <Target size={24} style={{ color: colors.status.info }} />
              </div>
              <h3
                className="text-2xl font-bold"
                style={{ color: colors.text.primary }}
              >
                Our Mission
              </h3>
            </div>

            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: colors.text.secondary }}
            >
              To provide quality education that nurtures academic excellence,
              character development, and spiritual growth in a supportive
              boarding environment, preparing students for success in higher
              education and meaningful contributions to society.
            </p>

            <div className="space-y-3">
              {[
                "Excellence in academic achievement",
                "Character and moral development",
                "Spiritual growth and Christian values",
                "Leadership and life skills training",
              ].map((point, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.status.success }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vision */}
          <div
            className="p-8 rounded-2xl border"
            style={{
              backgroundColor: colors.card.background,
              borderColor: colors.card.border,
            }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: colors.status.successBg }}
              >
                <Eye size={24} style={{ color: colors.status.success }} />
              </div>
              <h3
                className="text-2xl font-bold"
                style={{ color: colors.text.primary }}
              >
                Our Vision
              </h3>
            </div>

            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: colors.text.secondary }}
            >
              To be the leading boarding secondary school in Nigeria, recognized
              for academic excellence, character development, and producing
              graduates who are leaders, innovators, and positive change agents
              in their communities and beyond.
            </p>

            <div className="space-y-3">
              {[
                "Leading institution in academic standards",
                "Benchmark for character education",
                "Producer of future leaders",
                "Center of educational innovation",
              ].map((point, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.status.warning }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Principles */}
        <div className="mt-16">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Our Core Principles
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div
              className="flex items-start space-x-4 p-6 rounded-lg"
              style={{ backgroundColor: colors.card.backgroundElevated }}
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: colors.interactive.selected }}
              >
                <Heart size={20} style={{ color: colors.icon.accent }} />
              </div>
              <div>
                <h4
                  className="font-bold mb-2"
                  style={{ color: colors.text.primary }}
                >
                  Faith-Based Education
                </h4>
                <p className="text-sm" style={{ color: colors.text.secondary }}>
                  Integrating Christian values and moral principles into every
                  aspect of education and character development.
                </p>
              </div>
            </div>

            <div
              className="flex items-start space-x-4 p-6 rounded-lg"
              style={{ backgroundColor: colors.card.backgroundElevated }}
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: colors.interactive.selected }}
              >
                <Lightbulb size={20} style={{ color: colors.icon.accent }} />
              </div>
              <div>
                <h4
                  className="font-bold mb-2"
                  style={{ color: colors.text.primary }}
                >
                  Innovation in Learning
                </h4>
                <p className="text-sm" style={{ color: colors.text.secondary }}>
                  Embracing modern teaching methods and technology while
                  maintaining time-tested educational principles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

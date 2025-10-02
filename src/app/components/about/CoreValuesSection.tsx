// components/about/CoreValuesSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Heart,
  BookOpen,
  Users,
  Award,
  Shield,
  Lightbulb,
  Target,
  Star,
} from "lucide-react";

const coreValues = [
  {
    icon: Heart,
    title: "Faith & Spirituality",
    description: "Grounding education in Christian values and moral principles",
    color: "#EF4444",
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description: "Pursuing the highest standards in teaching and learning",
    color: "#3B82F6",
  },
  {
    icon: Users,
    title: "Community & Respect",
    description: "Fostering mutual respect and inclusive community spirit",
    color: "#10B981",
  },
  {
    icon: Award,
    title: "Leadership Development",
    description: "Cultivating leadership qualities and personal responsibility",
    color: "#F59E0B",
  },
  {
    icon: Shield,
    title: "Integrity & Honesty",
    description: "Upholding truth, transparency, and ethical conduct",
    color: "#8B5CF6",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Creativity",
    description: "Encouraging creative thinking and innovative problem-solving",
    color: "#06B6D4",
  },
  {
    icon: Target,
    title: "Excellence & Quality",
    description: "Striving for excellence in all aspects of school life",
    color: "#EC4899",
  },
  {
    icon: Star,
    title: "Personal Growth",
    description: "Supporting individual development and self-actualization",
    color: "#84CC16",
  },
];

export function CoreValuesSection() {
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
            Our Foundation
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Core <span style={{ color: colors.text.cream }}>Values</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            These fundamental values guide everything we do and form the
            foundation of our educational philosophy and community culture.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((value, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border text-center transition-all duration-300 hover:shadow-lg cursor-pointer"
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
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${value.color}15` }}
              >
                <value.icon size={32} style={{ color: value.color }} />
              </div>

              <h3
                className="text-lg font-bold mb-3"
                style={{ color: colors.text.primary }}
              >
                {value.title}
              </h3>

              <p
                className="text-sm leading-relaxed"
                style={{ color: colors.text.secondary }}
              >
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Values Statement */}
        <div
          className="mt-16 p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundElevated,
            borderColor: colors.card.border,
          }}
        >
          <h3
            className="text-2xl font-bold mb-4"
            style={{ color: colors.text.primary }}
          >
            Our Commitment
          </h3>
          <p
            className="text-lg leading-relaxed max-w-4xl mx-auto"
            style={{ color: colors.text.secondary }}
          >
            These values are not just words on a wall—they are lived experiences
            that shape our daily interactions, decision-making processes, and
            the overall culture of our school community. Every student, teacher,
            and staff member is expected to embody these values in their conduct
            and contribute to maintaining the high standards that define Christ
            the King Anglo-Saxon Boarding College.
          </p>
        </div>
      </div>
    </section>
  );
}

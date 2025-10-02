// components/about/AchievementsSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Trophy,
  GraduationCap,
  Users,
  Star,
  Target,
  Award,
  BookOpen,
  TrendingUp,
} from "lucide-react";

const achievements = [
  {
    category: "Academic Excellence",
    icon: BookOpen,
    color: "#3B82F6",
    stats: [
      { value: "98%", label: "WAEC Pass Rate (2024)" },
      { value: "95%", label: "University Admission Rate" },
      { value: "85%", label: "5 Credits & Above" },
      { value: "12:1", label: "Student-Teacher Ratio" },
    ],
  },
  {
    category: "Student Development",
    icon: Users,
    color: "#10B981",
    stats: [
      { value: "500+", label: "Current Students" },
      { value: "1000+", label: "Alumni Worldwide" },
      { value: "15+", label: "Student Clubs" },
      { value: "24/7", label: "Pastoral Care" },
    ],
  },
  {
    category: "Recognition & Awards",
    icon: Trophy,
    color: "#F59E0B",
    stats: [
      { value: "15+", label: "Years of Excellence" },
      { value: "50+", label: "Academic Awards" },
      { value: "25+", label: "Sports Trophies" },
      { value: "Top 10", label: "Schools in Lagos" },
    ],
  },
  {
    category: "Growth & Impact",
    icon: TrendingUp,
    color: "#8B5CF6",
    stats: [
      { value: "1000%", label: "Growth Since 2008" },
      { value: "40+", label: "Teaching Staff" },
      { value: "8", label: "Fully Equipped Labs" },
      { value: "100%", label: "Graduate Employment" },
    ],
  },
];

const recentAchievements = [
  {
    year: "2024",
    title: "Best WAEC Performance",
    description: "Achieved 98% pass rate, highest in our history",
    category: "Academic",
  },
  {
    year: "2024",
    title: "Inter-School Quiz Champion",
    description: "Won Lagos State Secondary Schools Quiz Competition",
    category: "Competition",
  },
  {
    year: "2023",
    title: "Excellence in Science Education",
    description: "Awarded by Nigeria Educational Research Council",
    category: "Recognition",
  },
  {
    year: "2023",
    title: "Sports Excellence Award",
    description: "Outstanding performance in inter-school athletics",
    category: "Sports",
  },
  {
    year: "2022",
    title: "Model Boarding School",
    description: "Recognized as model boarding school in Nigeria",
    category: "Recognition",
  },
];

export function AchievementsSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.secondary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-wider"
            style={{ color: colors.text.accent }}
          >
            Our Success Story
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Remarkable{" "}
            <span style={{ color: colors.text.cream }}>Achievements</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our commitment to excellence has resulted in outstanding
            achievements across academics, sports, and character development,
            setting new standards in educational excellence.
          </p>
        </div>

        {/* Achievement Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg"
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
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${achievement.color}15` }}
                >
                  <achievement.icon
                    size={20}
                    style={{ color: achievement.color }}
                  />
                </div>
                <h3
                  className="font-bold text-sm"
                  style={{ color: colors.text.primary }}
                >
                  {achievement.category}
                </h3>
              </div>

              {/* Stats */}
              <div className="space-y-4">
                {achievement.stats.map((stat, statIndex) => (
                  <div key={statIndex} className="text-center">
                    <div
                      className="text-2xl font-bold"
                      style={{ color: achievement.color }}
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
          ))}
        </div>

        {/* Recent Achievements Timeline */}
        <div>
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Recent Milestones
          </h3>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {recentAchievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-6 p-6 rounded-lg border transition-all duration-300"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.card.backgroundElevated;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.card.background;
                  }}
                >
                  {/* Year Badge */}
                  <div
                    className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-bold"
                    style={{
                      backgroundColor: colors.button.primary.bg,
                      color: colors.button.primary.text,
                    }}
                  >
                    {achievement.year}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4
                        className="text-lg font-bold"
                        style={{ color: colors.text.primary }}
                      >
                        {achievement.title}
                      </h4>
                      <span
                        className="px-2 py-1 rounded text-xs font-medium"
                        style={{
                          backgroundColor: colors.status.infoBg,
                          color: colors.status.infoText,
                        }}
                      >
                        {achievement.category}
                      </span>
                    </div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: colors.text.secondary }}
                    >
                      {achievement.description}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <Award size={24} style={{ color: colors.icon.accent }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div
          className="mt-16 p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <Star
            size={48}
            style={{ color: colors.icon.accent }}
            className="mx-auto mb-4"
          />
          <h3
            className="text-2xl font-bold mb-4"
            style={{ color: colors.text.primary }}
          >
            Be Part of Our Success Story
          </h3>
          <p
            className="text-lg leading-relaxed max-w-2xl mx-auto"
            style={{ color: colors.text.secondary }}
          >
            Join a community where excellence is not just expected but achieved.
            Your journey to academic and personal success starts here.
          </p>
        </div>
      </div>
    </section>
  );
}

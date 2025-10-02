// components/academics/ExaminationSystemSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Award,
  Calendar,
  Target,
  TrendingUp,
  FileText,
  CheckCircle,
} from "lucide-react";

const examBoards = [
  {
    name: "GCE Board Cameroon",
    description: "Official examination board for Cameroon",
    exams: ["GCE Ordinary Level", "GCE Advanced Level"],
    sessions: ["June Session", "November Session (O Level only)"],
    icon: Award,
  },
];

const examResults = [
  {
    year: "2024",
    oLevel: { passRate: "98%", distinction: "85%", credit: "95%" },
    aLevel: { passRate: "95%", aGrades: "70%", distinction: "88%" },
  },
  {
    year: "2023",
    oLevel: { passRate: "97%", distinction: "82%", credit: "93%" },
    aLevel: { passRate: "94%", aGrades: "68%", distinction: "85%" },
  },
  {
    year: "2022",
    oLevel: { passRate: "96%", distinction: "80%", credit: "91%" },
    aLevel: { passRate: "93%", aGrades: "65%", distinction: "83%" },
  },
];

const preparationStrategy = [
  {
    phase: "Foundation Phase",
    duration: "Form 1-3",
    focus: "Building strong fundamentals and study habits",
    activities: [
      "Basic concept mastery",
      "Study skills development",
      "Continuous assessment",
    ],
  },
  {
    phase: "O Level Preparation",
    duration: "Form 4-5",
    focus: "Intensive GCE O Level preparation",
    activities: [
      "Mock examinations",
      "Past question analysis",
      "Exam technique training",
    ],
  },
  {
    phase: "A Level Excellence",
    duration: "Lower & Upper 6th",
    focus: "Advanced studies and university preparation",
    activities: [
      "Research projects",
      "University preparation",
      "Scholarship guidance",
    ],
  },
];

export function ExaminationSystemSection() {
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
            Examination Excellence
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            GCE{" "}
            <span style={{ color: colors.text.cream }}>Examination System</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our students consistently achieve outstanding results in the General
            Certificate of Education examinations, administered by the GCE Board
            Cameroon.
          </p>
        </div>

        {/* Exam Board Information */}
        <div className="mb-16">
          {examBoards.map((board, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border"
              style={{
                backgroundColor: colors.card.backgroundElevated,
                borderColor: colors.card.border,
              }}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <board.icon
                      size={32}
                      style={{ color: colors.icon.accent }}
                    />
                    <h3
                      className="text-2xl font-bold"
                      style={{ color: colors.text.primary }}
                    >
                      {board.name}
                    </h3>
                  </div>
                  <p
                    className="text-lg mb-6"
                    style={{ color: colors.text.secondary }}
                  >
                    {board.description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4
                        className="font-semibold mb-3"
                        style={{ color: colors.text.primary }}
                      >
                        Examinations Offered:
                      </h4>
                      <ul className="space-y-2">
                        {board.exams.map((exam, examIndex) => (
                          <li
                            key={examIndex}
                            className="flex items-center space-x-2"
                          >
                            <CheckCircle
                              size={16}
                              style={{ color: colors.status.success }}
                            />
                            <span
                              className="text-sm"
                              style={{ color: colors.text.secondary }}
                            >
                              {exam}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4
                        className="font-semibold mb-3"
                        style={{ color: colors.text.primary }}
                      >
                        Examination Sessions:
                      </h4>
                      <ul className="space-y-2">
                        {board.sessions.map((session, sessionIndex) => (
                          <li
                            key={sessionIndex}
                            className="flex items-center space-x-2"
                          >
                            <Calendar
                              size={16}
                              style={{ color: colors.icon.accent }}
                            />
                            <span
                              className="text-sm"
                              style={{ color: colors.text.secondary }}
                            >
                              {session}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  className="p-6 rounded-lg border"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                >
                  <h4
                    className="text-xl font-bold mb-4 text-center"
                    style={{ color: colors.text.primary }}
                  >
                    2024 Results Highlights
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: colors.status.success }}
                      >
                        98%
                      </div>
                      <div
                        className="text-xs font-medium"
                        style={{ color: colors.text.secondary }}
                      >
                        O Level Pass Rate
                      </div>
                    </div>
                    <div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: colors.status.success }}
                      >
                        95%
                      </div>
                      <div
                        className="text-xs font-medium"
                        style={{ color: colors.text.secondary }}
                      >
                        A Level Pass Rate
                      </div>
                    </div>
                    <div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: colors.text.accent }}
                      >
                        85%
                      </div>
                      <div
                        className="text-xs font-medium"
                        style={{ color: colors.text.secondary }}
                      >
                        O Level Distinctions
                      </div>
                    </div>
                    <div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: colors.text.accent }}
                      >
                        70%
                      </div>
                      <div
                        className="text-xs font-medium"
                        style={{ color: colors.text.secondary }}
                      >
                        A Level Grade A
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Historical Results */}
        <div className="mb-16">
          <h3
            className="text-2xl font-bold text-center mb-8"
            style={{ color: colors.text.primary }}
          >
            Three-Year Performance Trend
          </h3>

          <div className="overflow-x-auto">
            <table
              className="w-full rounded-lg border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <thead>
                <tr style={{ backgroundColor: colors.card.backgroundElevated }}>
                  <th
                    className="px-6 py-4 text-left font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    Year
                  </th>
                  <th
                    className="px-6 py-4 text-center font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    O Level Pass Rate
                  </th>
                  <th
                    className="px-6 py-4 text-center font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    O Level Distinctions
                  </th>
                  <th
                    className="px-6 py-4 text-center font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    A Level Pass Rate
                  </th>
                  <th
                    className="px-6 py-4 text-center font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    A Level Grade A
                  </th>
                </tr>
              </thead>
              <tbody>
                {examResults.map((result, index) => (
                  <tr
                    key={index}
                    className="border-t"
                    style={{ borderColor: colors.border.secondary }}
                  >
                    <td
                      className="px-6 py-4 font-semibold"
                      style={{ color: colors.text.accent }}
                    >
                      {result.year}
                    </td>
                    <td
                      className="px-6 py-4 text-center"
                      style={{ color: colors.text.secondary }}
                    >
                      {result.oLevel.passRate}
                    </td>
                    <td
                      className="px-6 py-4 text-center"
                      style={{ color: colors.text.secondary }}
                    >
                      {result.oLevel.distinction}
                    </td>
                    <td
                      className="px-6 py-4 text-center"
                      style={{ color: colors.text.secondary }}
                    >
                      {result.aLevel.passRate}
                    </td>
                    <td
                      className="px-6 py-4 text-center"
                      style={{ color: colors.text.secondary }}
                    >
                      {result.aLevel.aGrades}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Preparation Strategy */}
        <div>
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Our Examination Preparation Strategy
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {preparationStrategy.map((phase, index) => (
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
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.card.background;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div className="text-center mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: colors.button.primary.bg }}
                  >
                    <span
                      className="font-bold text-lg"
                      style={{ color: colors.button.primary.text }}
                    >
                      {index + 1}
                    </span>
                  </div>
                  <h4
                    className="text-xl font-bold mb-1"
                    style={{ color: colors.text.primary }}
                  >
                    {phase.phase}
                  </h4>
                  <p
                    className="text-sm font-medium"
                    style={{ color: colors.text.accent }}
                  >
                    {phase.duration}
                  </p>
                </div>

                <p
                  className="text-sm mb-4"
                  style={{ color: colors.text.secondary }}
                >
                  {phase.focus}
                </p>

                <ul className="space-y-2">
                  {phase.activities.map((activity, activityIndex) => (
                    <li
                      key={activityIndex}
                      className="flex items-center space-x-2"
                    >
                      <Target size={14} style={{ color: colors.icon.accent }} />
                      <span
                        className="text-xs"
                        style={{ color: colors.text.secondary }}
                      >
                        {activity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

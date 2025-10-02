// components/academics/SubjectOfferingsSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  Palette,
  Languages,
  Computer,
  TrendingUp,
} from "lucide-react";

const subjectCategories = [
  {
    category: "Core Subjects (Compulsory)",
    icon: BookOpen,
    color: "#3B82F6",
    subjects: [
      {
        name: "English Language",
        level: "O & A Level",
        description: "Communication skills and literature",
      },
      {
        name: "French",
        level: "O & A Level",
        description: "Cameroon's official language mastery",
      },
      {
        name: "Mathematics",
        level: "O & A Level",
        description: "Pure and applied mathematics",
      },
      {
        name: "Religious Studies",
        level: "O Level",
        description: "Christian education and moral development",
      },
    ],
  },
  {
    category: "Sciences",
    icon: FlaskConical,
    color: "#10B981",
    subjects: [
      {
        name: "Physics",
        level: "O & A Level",
        description: "Fundamental principles and applications",
      },
      {
        name: "Chemistry",
        level: "O & A Level",
        description: "Chemical processes and laboratory skills",
      },
      {
        name: "Biology",
        level: "O & A Level",
        description: "Life sciences and environmental studies",
      },
      {
        name: "Computer Science",
        level: "O & A Level",
        description: "Programming and digital literacy",
      },
      {
        name: "Further Mathematics",
        level: "A Level",
        description: "Advanced mathematical concepts",
      },
    ],
  },
  {
    category: "Humanities & Social Sciences",
    icon: Globe,
    color: "#F59E0B",
    subjects: [
      {
        name: "History",
        level: "O & A Level",
        description: "Cameroon and world history",
      },
      {
        name: "Geography",
        level: "O & A Level",
        description: "Physical and human geography",
      },
      {
        name: "Economics",
        level: "O & A Level",
        description: "Economic principles and applications",
      },
      {
        name: "Government/Civics",
        level: "O Level",
        description: "Cameroon government and citizenship",
      },
      {
        name: "Literature in English",
        level: "O & A Level",
        description: "Literary analysis and appreciation",
      },
    ],
  },
  {
    category: "Practical & Technical",
    icon: Computer,
    color: "#8B5CF6",
    subjects: [
      {
        name: "Information Technology",
        level: "O Level",
        description: "Digital skills and applications",
      },
      {
        name: "Technical Drawing",
        level: "O Level",
        description: "Engineering and design principles",
      },
      {
        name: "Food & Nutrition",
        level: "O Level",
        description: "Health and nutrition science",
      },
      {
        name: "Business Studies",
        level: "O Level",
        description: "Entrepreneurship and commerce",
      },
    ],
  },
];

const universityPathways = [
  {
    field: "Medicine & Health Sciences",
    universities: [
      "University of Yaounde I",
      "University of Buea",
      "Catholic University of Cameroon",
    ],
    requirements: "Biology, Chemistry, Physics (A Level)",
  },
  {
    field: "Engineering & Technology",
    universities: [
      "University of Yaounde I",
      "National Advanced School of Engineering",
    ],
    requirements: "Mathematics, Physics, Chemistry (A Level)",
  },
  {
    field: "Business & Economics",
    universities: ["University of Dschang", "University of Douala", "ESRIC"],
    requirements: "Mathematics, Economics, any other A Level",
  },
  {
    field: "Social Sciences",
    universities: ["University of Yaounde II", "University of Ngaoundere"],
    requirements: "Any three A Level subjects",
  },
];

export function SubjectOfferingsSection() {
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
            Academic Programs
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Comprehensive{" "}
            <span style={{ color: colors.text.cream }}>Subject Offerings</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our curriculum follows the Cameroon Ministry of Education standards,
            preparing students for GCE O and A Level examinations and university
            admission.
          </p>
        </div>

        {/* Subject Categories */}
        <div className="space-y-12 mb-16">
          {subjectCategories.map((category, index) => (
            <div key={index}>
              <div className="flex items-center space-x-3 mb-8">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}15` }}
                >
                  <category.icon size={24} style={{ color: category.color }} />
                </div>
                <h3
                  className="text-2xl font-bold"
                  style={{ color: colors.text.primary }}
                >
                  {category.category}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.subjects.map((subject, subjectIndex) => (
                  <div
                    key={subjectIndex}
                    className="p-6 rounded-lg border transition-all duration-300 hover:shadow-lg"
                    style={{
                      backgroundColor: colors.card.background,
                      borderColor: colors.card.border,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        colors.card.backgroundElevated;
                      e.currentTarget.style.borderColor =
                        colors.card.borderHover;
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor =
                        colors.card.background;
                      e.currentTarget.style.borderColor = colors.card.border;
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4
                        className="font-bold"
                        style={{ color: colors.text.primary }}
                      >
                        {subject.name}
                      </h4>
                      <span
                        className="px-2 py-1 rounded text-xs font-medium"
                        style={{
                          backgroundColor: colors.status.infoBg,
                          color: colors.status.infoText,
                        }}
                      >
                        {subject.level}
                      </span>
                    </div>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {subject.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* University Pathways */}
        <div>
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            University Pathways in Cameroon
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {universityPathways.map((pathway, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border"
                style={{
                  backgroundColor: colors.card.backgroundElevated,
                  borderColor: colors.card.border,
                }}
              >
                <h4
                  className="text-xl font-bold mb-3"
                  style={{ color: colors.text.primary }}
                >
                  {pathway.field}
                </h4>

                <div className="mb-4">
                  <h5
                    className="text-sm font-semibold mb-2"
                    style={{ color: colors.text.accent }}
                  >
                    Partner Universities:
                  </h5>
                  <ul className="space-y-1">
                    {pathway.universities.map((university, uniIndex) => (
                      <li
                        key={uniIndex}
                        className="text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        • {university}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5
                    className="text-sm font-semibold mb-1"
                    style={{ color: colors.text.accent }}
                  >
                    A Level Requirements:
                  </h5>
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    {pathway.requirements}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bilingual Education Highlight */}
        <div
          className="mt-16 p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <Languages
            size={48}
            style={{ color: colors.icon.accent }}
            className="mx-auto mb-4"
          />
          <h3
            className="text-2xl font-bold mb-4"
            style={{ color: colors.text.primary }}
          >
            Bilingual Education Excellence
          </h3>
          <p
            className="text-lg leading-relaxed max-w-3xl mx-auto"
            style={{ color: colors.text.secondary }}
          >
            As a school in Cameroon, we emphasize proficiency in both English
            and French, preparing our students to excel in Cameroon's bilingual
            society and compete globally. Our graduates are fluent in both
            official languages, giving them a significant advantage in higher
            education and career opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}

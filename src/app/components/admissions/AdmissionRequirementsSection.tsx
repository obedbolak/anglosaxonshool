// components/admissions/AdmissionRequirementsSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  FileText,
  GraduationCap,
  Users,
  CheckCircle,
  AlertCircle,
  Calendar,
  CreditCard,
  Phone,
} from "lucide-react";

const admissionCategories = [
  {
    category: "Form 1 (Class 6)",
    ageRange: "11-13 years",
    requirements: [
      "Certificate of completion of Primary Education",
      "Common Entrance Examination results",
      "Birth certificate or age declaration",
      "Medical certificate from recognized hospital",
      "Transfer certificate (if from another school)",
      "Passport photographs (8 copies)",
      "Parent/Guardian identification documents",
    ],
    minRequirements: "Pass in Common Entrance or equivalent",
  },
  {
    category: "Form 4 (Class 3)",
    ageRange: "14-16 years",
    requirements: [
      "First School Leaving Certificate (FSLC)",
      "Form 3 results or equivalent",
      "Birth certificate or age declaration",
      "Medical certificate from recognized hospital",
      "Transfer certificate with good conduct",
      "Passport photographs (8 copies)",
      "Parent/Guardian identification documents",
    ],
    minRequirements: "Minimum of 5 passes in Form 3 exams",
  },
  {
    category: "Lower Sixth (A Level)",
    ageRange: "16-18 years",
    requirements: [
      "GCE O Level certificate",
      "Form 5 completion certificate",
      "Birth certificate or age declaration",
      "Medical certificate from recognized hospital",
      "Transfer certificate with good conduct",
      "Passport photographs (8 copies)",
      "Parent/Guardian identification documents",
    ],
    minRequirements:
      "Minimum of 5 O Level passes including English and Mathematics",
  },
];

const documentGuidelines = [
  {
    document: "Medical Certificate",
    requirements: [
      "From government hospital or recognized private clinic",
      "Must include general health status",
      "Vaccination records (Yellow fever, others)",
      "Special medical needs declaration",
      "Valid for 3 months from date of issue",
    ],
    icon: FileText,
  },
  {
    document: "Academic Records",
    requirements: [
      "Original certificates and photocopies",
      "Certified by issuing institution",
      "English translation if in French",
      "School reports from last 2 years",
      "Conduct certificate from previous school",
    ],
    icon: GraduationCap,
  },
  {
    document: "Identity Documents",
    requirements: [
      "Student birth certificate (original + copy)",
      "Parent/Guardian ID card or passport",
      "Proof of residence in Cameroon",
      "Family certificate (if applicable)",
      "Guardian appointment letter (if applicable)",
    ],
    icon: Users,
  },
];

const specialAdmissions = [
  {
    category: "International Students",
    description:
      "Students from other countries or Cameroonian students returning from abroad",
    requirements: [
      "Educational credential evaluation",
      "English proficiency test (if applicable)",
      "Valid passport and visa documents",
      "International medical insurance",
      "Previous school curriculum details",
    ],
  },
  {
    category: "Transfer Students",
    description: "Students transferring from other secondary schools",
    requirements: [
      "Transfer letter from previous school",
      "Academic transcripts with grades",
      "Disciplinary record certificate",
      "Curriculum alignment assessment",
      "Catch-up program evaluation",
    ],
  },
  {
    category: "Scholarship Applicants",
    description: "Students applying for need-based or merit scholarships",
    requirements: [
      "Financial need assessment form",
      "Parent/Guardian income declaration",
      "Community leader recommendation",
      "Academic excellence certificates",
      "Essay on educational goals",
    ],
  },
];

const applicationChecklist = [
  "Complete application form",
  "Pay non-refundable application fee (25,000 FCFA)",
  "Submit all required documents",
  "Attend entrance examination",
  "Participate in interview session",
  "Await admission decision",
  "Complete enrollment if accepted",
];

export function AdmissionRequirementsSection() {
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
            Admission Requirements
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            How to <span style={{ color: colors.text.cream }}>Apply</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our admission process is designed to identify students who will
            thrive in our academic environment while maintaining the highest
            standards of integrity and excellence.
          </p>
        </div>

        {/* Admission Categories */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Admission Categories
          </h3>

          <div className="space-y-8">
            {admissionCategories.map((category, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Category Header */}
                  <div>
                    <h4
                      className="text-xl font-bold mb-2"
                      style={{ color: colors.text.primary }}
                    >
                      {category.category}
                    </h4>
                    <p
                      className="text-sm mb-2"
                      style={{ color: colors.text.accent }}
                    >
                      Age Range: {category.ageRange}
                    </p>
                    <div
                      className="p-3 rounded-lg"
                      style={{
                        backgroundColor: colors.status.infoBg,
                        border: `1px solid ${colors.status.infoBorder}`,
                      }}
                    >
                      <p
                        className="text-sm font-medium"
                        style={{ color: colors.status.infoText }}
                      >
                        Minimum Requirement: {category.minRequirements}
                      </p>
                    </div>
                  </div>

                  {/* Requirements List */}
                  <div className="lg:col-span-2">
                    <h5
                      className="font-semibold mb-4"
                      style={{ color: colors.text.primary }}
                    >
                      Required Documents:
                    </h5>
                    <div className="grid md:grid-cols-2 gap-3">
                      {category.requirements.map((requirement, reqIndex) => (
                        <div
                          key={reqIndex}
                          className="flex items-start space-x-2"
                        >
                          <CheckCircle
                            size={16}
                            style={{ color: colors.status.success }}
                            className="flex-shrink-0 mt-0.5"
                          />
                          <span
                            className="text-sm"
                            style={{ color: colors.text.secondary }}
                          >
                            {requirement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Guidelines */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Document Guidelines
          </h3>

          <div className="grid lg:grid-cols-3 gap-8">
            {documentGuidelines.map((guide, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border"
                style={{
                  backgroundColor: colors.card.backgroundElevated,
                  borderColor: colors.card.border,
                }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <guide.icon size={24} style={{ color: colors.icon.accent }} />
                  <h4
                    className="text-lg font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    {guide.document}
                  </h4>
                </div>

                <ul className="space-y-3">
                  {guide.requirements.map((requirement, reqIndex) => (
                    <li key={reqIndex} className="flex items-start space-x-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-2"
                        style={{ backgroundColor: colors.status.warning }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        {requirement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Special Admissions */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Special Admission Categories
          </h3>

          <div className="space-y-6">
            {specialAdmissions.map((special, index) => (
              <div
                key={index}
                className="p-6 rounded-lg border"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                <div className="grid lg:grid-cols-3 gap-6 items-start">
                  <div>
                    <h4
                      className="text-lg font-bold mb-2"
                      style={{ color: colors.text.primary }}
                    >
                      {special.category}
                    </h4>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {special.description}
                    </p>
                  </div>

                  <div className="lg:col-span-2">
                    <h5
                      className="font-semibold mb-3"
                      style={{ color: colors.text.primary }}
                    >
                      Additional Requirements:
                    </h5>
                    <div className="grid md:grid-cols-2 gap-2">
                      {special.requirements.map((requirement, reqIndex) => (
                        <div
                          key={reqIndex}
                          className="flex items-start space-x-2"
                        >
                          <AlertCircle
                            size={14}
                            style={{ color: colors.status.warning }}
                            className="flex-shrink-0 mt-0.5"
                          />
                          <span
                            className="text-sm"
                            style={{ color: colors.text.secondary }}
                          >
                            {requirement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Checklist */}
        <div
          className="p-8 rounded-2xl border"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <h3
            className="text-2xl font-bold text-center mb-8"
            style={{ color: colors.text.primary }}
          >
            Application Checklist
          </h3>

          <div className="max-w-2xl mx-auto">
            <div className="space-y-4">
              {applicationChecklist.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-3 rounded-lg"
                  style={{ backgroundColor: colors.card.background }}
                >
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold"
                    style={{
                      backgroundColor: colors.button.primary.bg,
                      color: colors.button.primary.text,
                    }}
                  >
                    {index + 1}
                  </div>
                  <span
                    className="font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-8">
            <div
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg"
              style={{
                backgroundColor: colors.status.successBg,
                border: `1px solid ${colors.status.successBorder}`,
              }}
            >
              <Phone size={16} style={{ color: colors.status.success }} />
              <span
                className="text-sm font-medium"
                style={{ color: colors.status.successText }}
              >
                Need help? Call our admissions office: +237 677 123 457
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

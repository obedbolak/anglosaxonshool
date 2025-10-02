// components/home/AdmissionsSection.tsx
"use client";

import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  FileText,
  Calendar,
  CheckCircle,
  DollarSign,
  Phone,
  ArrowRight,
  Users,
  Clock,
} from "lucide-react";

const admissionSteps = [
  {
    step: 1,
    title: "Application Form",
    description:
      "Complete and submit the online application form with required documents",
    icon: FileText,
    status: "Open",
  },
  {
    step: 2,
    title: "Entrance Examination",
    description:
      "Take the entrance examination in Mathematics, English, and General Knowledge",
    icon: CheckCircle,
    status: "Scheduled",
  },
  {
    step: 3,
    title: "Interview",
    description: "Attend an interview session with parents/guardians",
    icon: Users,
    status: "By Appointment",
  },
  {
    step: 4,
    title: "Admission Decision",
    description: "Receive admission decision and enrollment instructions",
    icon: CheckCircle,
    status: "Within 2 weeks",
  },
];

const admissionRequirements = [
  "Completed application form",
  "Birth certificate or age declaration",
  "Previous academic records/transcripts",
  "Passport photographs (4 copies)",
  "Medical certificate of fitness",
  "Transfer certificate (if applicable)",
  "Parent/Guardian identification",
  "Non-refundable application fee",
];

const keyDates = [
  { event: "Application Opens", date: "January 15, 2025" },
  { event: "Application Deadline", date: "April 30, 2025" },
  { event: "Entrance Examination", date: "May 15, 2025" },
  { event: "Interview Period", date: "May 20-25, 2025" },
  { event: "Admission Results", date: "June 10, 2025" },
  { event: "Resumption Date", date: "September 8, 2025" },
];

export function AdmissionsSection() {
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
            Admissions
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Join Our{" "}
            <span style={{ color: colors.text.cream }}>Academic Family</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Begin your journey towards academic excellence and character
            development. Our admission process is designed to identify students
            who will thrive in our challenging yet supportive environment.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Admission Process */}
          <div className="lg:col-span-2">
            <h3
              className="text-2xl font-bold mb-8"
              style={{ color: colors.text.primary }}
            >
              Admission Process
            </h3>

            <div className="space-y-6">
              {admissionSteps.map((step, index) => (
                <div
                  key={step.step}
                  className="flex items-start space-x-4 p-6 rounded-lg border transition-all duration-300"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                >
                  {/* Step Number */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                    style={{
                      backgroundColor: colors.button.primary.bg,
                      color: colors.button.primary.text,
                    }}
                  >
                    {step.step}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4
                        className="text-lg font-bold"
                        style={{ color: colors.text.primary }}
                      >
                        {step.title}
                      </h4>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: colors.status.successBg,
                          color: colors.status.successText,
                        }}
                      >
                        {step.status}
                      </span>
                    </div>
                    <p
                      className="text-sm leading-relaxed mb-3"
                      style={{ color: colors.text.secondary }}
                    >
                      {step.description}
                    </p>
                    <div className="flex items-center">
                      <step.icon
                        size={16}
                        style={{ color: colors.icon.accent }}
                        className="mr-2"
                      />
                      <span
                        className="text-xs font-medium"
                        style={{ color: colors.text.accent }}
                      >
                        Step {step.step} of {admissionSteps.length}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Requirements */}
            <div className="mt-12">
              <h4
                className="text-xl font-bold mb-6"
                style={{ color: colors.text.primary }}
              >
                Admission Requirements
              </h4>
              <div
                className="p-6 rounded-lg border"
                style={{
                  backgroundColor: colors.card.backgroundElevated,
                  borderColor: colors.card.border,
                }}
              >
                <div className="grid md:grid-cols-2 gap-4">
                  {admissionRequirements.map((requirement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle
                        size={16}
                        style={{ color: colors.status.success }}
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

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Key Dates */}
            <div
              className="p-6 rounded-lg border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <div className="flex items-center space-x-2 mb-6">
                <Calendar size={24} style={{ color: colors.icon.accent }} />
                <h4
                  className="text-xl font-bold"
                  style={{ color: colors.text.primary }}
                >
                  Key Dates
                </h4>
              </div>

              <div className="space-y-4">
                {keyDates.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: colors.text.primary }}
                    >
                      {item.event}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: colors.text.secondary }}
                    >
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Admissions */}
            <div
              className="p-6 rounded-lg border"
              style={{
                backgroundColor: colors.card.backgroundHighlight,
                borderColor: colors.card.border,
              }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Phone size={24} style={{ color: colors.icon.accent }} />
                <h4
                  className="text-xl font-bold"
                  style={{ color: colors.text.primary }}
                >
                  Contact Admissions
                </h4>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span
                    className="font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    Phone:
                  </span>
                  <span
                    className="ml-2"
                    style={{ color: colors.text.secondary }}
                  >
                    +234 801 234 5678
                  </span>
                </div>
                <div>
                  <span
                    className="font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    Email:
                  </span>
                  <span
                    className="ml-2"
                    style={{ color: colors.text.secondary }}
                  >
                    admissions@ctkanglosaxon.edu.ng
                  </span>
                </div>
                <div>
                  <span
                    className="font-medium"
                    style={{ color: colors.text.primary }}
                  >
                    Office Hours:
                  </span>
                  <span
                    className="ml-2"
                    style={{ color: colors.text.secondary }}
                  >
                    Mon-Fri, 8:00 AM - 5:00 PM
                  </span>
                </div>
              </div>

              <button
                className="w-full mt-4 px-4 py-2 rounded font-semibold text-sm transition-colors duration-200"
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
                Schedule a Visit
              </button>
            </div>

            {/* Quick Apply */}
            <div
              className="p-6 rounded-lg text-center"
              style={{ background: colors.gradient.accent }}
            >
              <h4 className="text-xl font-bold mb-2 text-white">
                Ready to Apply?
              </h4>
              <p className="text-sm mb-4 text-white opacity-90">
                Start your application today and join our community of
                excellence.
              </p>
              <Link
                href="/apply"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: "white",
                  color: colors.button.primary.bg,
                }}
              >
                Apply Now
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

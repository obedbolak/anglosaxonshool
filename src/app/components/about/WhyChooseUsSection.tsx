// components/about/WhyChooseUsSection.tsx
"use client";

import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  CheckCircle,
  Star,
  Users,
  BookOpen,
  Heart,
  Shield,
  TrendingUp,
  Globe,
  ArrowRight,
  Award,
} from "lucide-react";

const reasons = [
  {
    icon: Star,
    title: "Academic Excellence",
    description:
      "Consistent 98% WAEC pass rate with 95% university admission success",
    highlights: [
      "WAEC Excellence",
      "University Preparation",
      "Small Class Sizes",
    ],
  },
  {
    icon: Heart,
    title: "Character Development",
    description:
      "Holistic education that builds moral character and leadership skills",
    highlights: [
      "Christian Values",
      "Leadership Training",
      "Ethical Foundation",
    ],
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    description:
      "Qualified teachers with passion for education and student success",
    highlights: [
      "Expert Teachers",
      "Personal Attention",
      "Continuous Training",
    ],
  },
  {
    icon: Shield,
    title: "Safe Environment",
    description:
      "24/7 security and comprehensive pastoral care for peace of mind",
    highlights: ["24/7 Security", "Medical Care", "Safe Campus"],
  },
  {
    icon: BookOpen,
    title: "Modern Facilities",
    description: "State-of-the-art classrooms, labs, and boarding facilities",
    highlights: ["Modern Labs", "ICT Center", "Library Resources"],
  },
  {
    icon: Globe,
    title: "Global Opportunities",
    description:
      "Preparing students for success in Nigerian and international universities",
    highlights: [
      "International Curriculum",
      "Global Connections",
      "Study Abroad",
    ],
  },
];

const testimonialHighlight = {
  quote:
    "Choosing CTK Anglo-Saxon for our son was the best decision we ever made. The transformation in his character, academic performance, and confidence has been remarkable.",
  author: "Mrs. Funmi Adebayo",
  role: "Parent of Temi Adebayo (Alumni, Class of 2023)",
  university: "Now studying Medicine at University of Ibadan",
};

const compareAdvantages = [
  "Proven track record of academic excellence",
  "Strong alumni network in various professions",
  "Comprehensive boarding care and supervision",
  "Individual attention with 12:1 student-teacher ratio",
  "Modern facilities and learning resources",
  "Strong spiritual and moral foundation",
  "Excellent university placement record",
  "Active parent-school partnership",
];

export function WhyChooseUsSection() {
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
            Why Choose Us
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            The <span style={{ color: colors.text.cream }}>CTK Advantage</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Discover what sets Christ the King Anglo-Saxon Boarding College
            apart and why families trust us with their children's education and
            future.
          </p>
        </div>

        {/* Main Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border transition-all duration-300 hover:shadow-lg"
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
                style={{ backgroundColor: colors.interactive.selected }}
              >
                <reason.icon size={24} style={{ color: colors.icon.accent }} />
              </div>

              <h3
                className="text-xl font-bold mb-3"
                style={{ color: colors.text.primary }}
              >
                {reason.title}
              </h3>

              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: colors.text.secondary }}
              >
                {reason.description}
              </p>

              <div className="space-y-2">
                {reason.highlights.map((highlight, highlightIndex) => (
                  <div
                    key={highlightIndex}
                    className="flex items-center space-x-2"
                  >
                    <CheckCircle
                      size={14}
                      style={{ color: colors.status.success }}
                    />
                    <span
                      className="text-xs font-medium"
                      style={{ color: colors.text.primary }}
                    >
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Highlight */}
        <div
          className="p-8 rounded-2xl border mb-16"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <Star
                size={48}
                style={{ color: colors.status.warning }}
                className="mx-auto mb-4"
                fill="currentColor"
              />
              <blockquote
                className="text-xl md:text-2xl italic leading-relaxed mb-6"
                style={{ color: colors.text.secondary }}
              >
                "{testimonialHighlight.quote}"
              </blockquote>
            </div>

            <div>
              <h4
                className="text-lg font-bold"
                style={{ color: colors.text.primary }}
              >
                {testimonialHighlight.author}
              </h4>
              <p
                className="text-sm font-medium"
                style={{ color: colors.text.accent }}
              >
                {testimonialHighlight.role}
              </p>
              <p className="text-xs" style={{ color: colors.text.secondary }}>
                {testimonialHighlight.university}
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Advantages */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ color: colors.text.primary }}
            >
              What Makes Us Different
            </h3>

            <div className="space-y-3">
              {compareAdvantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle
                    size={20}
                    style={{ color: colors.status.success }}
                    className="flex-shrink-0 mt-0.5"
                  />
                  <span
                    className="text-sm leading-relaxed"
                    style={{ color: colors.text.secondary }}
                  >
                    {advantage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ color: colors.text.primary }}
            >
              Success Metrics
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {[
                { metric: "98%", label: "WAEC Success Rate" },
                { metric: "95%", label: "University Admission" },
                { metric: "15+", label: "Years of Excellence" },
                { metric: "1000+", label: "Successful Alumni" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border text-center"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                >
                  <div
                    className="text-2xl font-bold"
                    style={{ color: colors.text.accent }}
                  >
                    {stat.metric}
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

            <div
              className="mt-6 p-4 rounded-lg border"
              style={{
                backgroundColor: colors.status.infoBg,
                borderColor: colors.status.infoBorder,
              }}
            >
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp size={20} style={{ color: colors.status.info }} />
                <h4
                  className="font-bold"
                  style={{ color: colors.status.infoText }}
                >
                  Consistent Growth
                </h4>
              </div>
              <p className="text-sm" style={{ color: colors.status.infoText }}>
                Our performance metrics have consistently improved year over
                year, demonstrating our commitment to excellence.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div
          className="p-8 rounded-2xl border text-center"
          style={{ background: colors.gradient.accent }}
        >
          <Award size={48} className="mx-auto mb-4 text-white" />
          <h3 className="text-2xl font-bold mb-4 text-white">
            Ready to Give Your Child the Best?
          </h3>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto mb-6 text-white opacity-90">
            Join the CTK Anglo-Saxon family and give your child the foundation
            for a successful future. Our admissions team is ready to guide you
            through the enrollment process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admissions"
              className="inline-flex items-center px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: "white",
                color: colors.button.primary.bg,
              }}
            >
              Start Application
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 rounded-lg font-bold text-lg border-2 border-white text-white transition-all duration-200 hover:bg-white"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "white";
                e.currentTarget.style.color = colors.button.primary.bg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "white";
              }}
            >
              Schedule Visit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

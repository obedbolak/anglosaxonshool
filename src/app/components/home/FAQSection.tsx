// components/home/FAQSection.tsx
"use client";

import { useState } from "react";
import { useThemeColors } from "../../hooks/useThemeColors";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question:
      "What are the admission requirements for Christ the King Anglo-Saxon Boarding College?",
    answer:
      "Admission requirements include: a completed application form, academic transcripts from previous schools, entrance examination results, medical certificate, birth certificate, and passport photographs. Students must also demonstrate good character and academic potential. We conduct interviews with both students and parents as part of the admission process.",
  },
  {
    question: "What is included in the boarding fees?",
    answer:
      "Our boarding fees cover accommodation, meals (breakfast, lunch, and dinner), laundry services, basic medical care, supervised study periods, recreational activities, and access to all school facilities. Additional costs may include personal items, textbooks, uniforms, and optional excursions.",
  },
  {
    question: "What subjects are offered in the senior secondary school?",
    answer:
      "We offer a comprehensive range of subjects including English Language, Mathematics, Physics, Chemistry, Biology, Computer Science, Economics, Government, Geography, Literature, History, Agricultural Science, Further Mathematics, and Technical Drawing. Students can choose subjects based on their career aspirations and university requirements.",
  },
  {
    question: "How is student safety and security ensured on campus?",
    answer:
      "Student safety is our top priority. We have 24/7 security personnel, CCTV surveillance, controlled access points, trained housemasters and housemistresses, medical personnel on campus, emergency protocols, and regular safety drills. All visitors must be registered and approved before entering the campus.",
  },
  {
    question: "What extracurricular activities are available?",
    answer:
      "We offer diverse extracurricular activities including sports (football, basketball, athletics, swimming), academic clubs (debate, quiz, science club), arts (drama, music, visual arts), leadership programs, community service, and spiritual activities. These activities help develop well-rounded students.",
  },
  {
    question: "How are students prepared for university admission?",
    answer:
      "Our university preparation includes career counseling, university application guidance, scholarship information, entrance exam preparation (JAMB, SAT, etc.), recommendation letter writing, and partnerships with various universities. We maintain a 95% university admission rate for our graduates.",
  },
  {
    question: "What is the student-teacher ratio?",
    answer:
      "We maintain a low student-teacher ratio of 12:1, ensuring personalized attention for each student. Our qualified teachers provide individualized support, and we also offer additional tutoring for students who need extra help in specific subjects.",
  },
  {
    question:
      "How do parents stay connected with their children and track progress?",
    answer:
      "Parents can stay connected through our parent portal, regular progress reports, parent-teacher conferences, visiting days, phone calls during designated times, and our school communication app. We also send weekly newsletters and updates about school activities and student achievements.",
  },
];

export function FAQSection() {
  const colors = useThemeColors();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
            Frequently Asked Questions
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Got Questions? We Have{" "}
            <span style={{ color: colors.text.cream }}>Answers</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Find answers to the most common questions about our boarding school,
            admission process, fees, and student life.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border rounded-lg overflow-hidden transition-all duration-200"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor:
                    openIndex === index
                      ? colors.border.accent
                      : colors.card.border,
                }}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between transition-colors duration-200"
                  style={{
                    backgroundColor:
                      openIndex === index
                        ? colors.interactive.selected
                        : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (openIndex !== index) {
                      e.currentTarget.style.backgroundColor =
                        colors.interactive.hover;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (openIndex !== index) {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  <h3
                    className="text-lg font-semibold pr-4"
                    style={{ color: colors.text.primary }}
                  >
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp
                        size={24}
                        style={{ color: colors.icon.accent }}
                      />
                    ) : (
                      <ChevronDown
                        size={24}
                        style={{ color: colors.icon.primary }}
                      />
                    )}
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className="px-6 pb-6 border-t"
                    style={{ borderColor: colors.border.secondary }}
                  >
                    <p
                      className="leading-relaxed pt-4"
                      style={{ color: colors.text.secondary }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact for More Questions */}
          <div
            className="mt-12 text-center p-8 rounded-lg border"
            style={{
              backgroundColor: colors.card.backgroundElevated,
              borderColor: colors.card.border,
            }}
          >
            <h3
              className="text-xl font-bold mb-2"
              style={{ color: colors.text.primary }}
            >
              Still Have Questions?
            </h3>
            <p className="mb-6" style={{ color: colors.text.secondary }}>
              Our admissions team is here to help you with any additional
              questions about Christ the King Anglo-Saxon Boarding College.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+2348012345678"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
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
                Call Us: +234 801 234 5678
              </a>
              <a
                href="mailto:admissions@ctkanglosaxon.edu.ng"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold border-2 transition-colors duration-200"
                style={{
                  backgroundColor: "transparent",
                  color: colors.text.primary,
                  borderColor: colors.border.primary,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.interactive.hover;
                  e.currentTarget.style.borderColor = colors.border.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = colors.border.primary;
                }}
              >
                Email Admissions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

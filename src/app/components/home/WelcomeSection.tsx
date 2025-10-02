// components/home/WelcomeSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import { Heart, Book, Users, Award } from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

const values = [
  {
    icon: Heart,
    title: "Christian Values",
    description: "Grounded in faith and moral excellence",
  },
  {
    icon: Book,
    title: "Academic Excellence",
    description: "Rigorous curriculum preparing for university",
  },
  {
    icon: Users,
    title: "Community Life",
    description: "Supportive boarding environment",
  },
  {
    icon: Award,
    title: "Character Building",
    description: "Developing leaders of tomorrow",
  },
];

export function WelcomeSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.secondary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-6">
              <span
                className="text-sm font-semibold uppercase tracking-wider"
                style={{ color: colors.text.accent }}
              >
                About Our School
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold mt-2 mb-6"
                style={{ color: colors.text.primary }}
              >
                Shaping Tomorrow's Leaders Through{" "}
                <span style={{ color: colors.text.cream }}>Excellence</span>
              </h2>
            </div>

            <div
              className="text-lg leading-relaxed mb-8 space-y-4"
              style={{ color: colors.text.secondary }}
            >
              <p>
                At Christ the King Anglo-Saxon Boarding College, we are
                committed to providing a holistic education that nurtures the
                mind, body, and spirit. Our boarding environment creates a
                unique opportunity for students to develop independence,
                leadership skills, and lifelong friendships.
              </p>
              <p>
                With a focus on academic excellence and character development,
                we prepare our students not just for university admission, but
                for meaningful contributions to society as responsible global
                citizens.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: colors.interactive.selected }}
                  >
                    <value.icon
                      size={20}
                      style={{ color: colors.icon.accent }}
                    />
                  </div>
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: colors.text.primary }}
                    >
                      {value.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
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
              Learn More About Us
            </Link>
          </div>

          {/* Right Content - Principal's Message */}
          <div
            className="rounded-2xl p-8 border"
            style={{
              backgroundColor: colors.card.background,
              borderColor: colors.card.border,
            }}
          >
            <div className="text-center mb-6">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <Image
                  src={PLACEHOLDER_IMAGES.principalPhoto} // Add principal's photo
                  alt="Principal"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3
                className="text-xl font-bold"
                style={{ color: colors.text.primary }}
              >
                Boh Chong Sam Francis Cho
              </h3>
              <p
                className="text-sm font-medium"
                style={{ color: colors.text.accent }}
              >
                Founder
              </p>
            </div>

            <blockquote
              className="text-center italic leading-relaxed"
              style={{ color: colors.text.secondary }}
            >
              "At Christ the King Anglo-Saxon Boarding College, we believe that
              education is not just about academic achievement, but about
              nurturing the whole person. Our students leave us not only
              academically prepared but as confident, compassionate, and
              principled young adults ready to make a positive impact in the
              world."
            </blockquote>

            <div className="text-center mt-6">
              <Link
                href="/principal-message"
                className="text-sm font-medium"
                style={{ color: colors.text.accent }}
              >
                Read Full Message →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

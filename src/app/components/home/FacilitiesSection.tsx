// components/home/FacilitiesSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Building,
  FlaskConical,
  BookOpen,
  Wifi,
  Utensils,
  Activity,
  Music,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

const facilities = [
  {
    icon: Building,
    title: "Modern Classrooms",
    description:
      "Well-ventilated, spacious classrooms equipped with modern teaching aids",
    image: PLACEHOLDER_IMAGES.classroom,
  },
  {
    icon: FlaskConical,
    title: "Science Laboratories",
    description: "Fully equipped Physics, Chemistry, Biology and Computer labs",
    image: PLACEHOLDER_IMAGES.scienceLab,
  },
  {
    icon: BookOpen,
    title: "Library & Resource Center",
    description:
      "Extensive collection of books, journals, and digital resources",
    image: PLACEHOLDER_IMAGES.library,
  },
  {
    icon: Activity,
    title: "Sports Complex",
    description:
      "Football field, basketball court, swimming pool, and gymnasium",
    image: PLACEHOLDER_IMAGES.sportsComplex,
  },
  {
    icon: Utensils,
    title: "Dining Hall",
    description: "Spacious dining facility serving nutritious meals",
    image: PLACEHOLDER_IMAGES.diningHall,
  },
  {
    icon: Stethoscope,
    title: "Medical Center",
    description:
      "24/7 medical facility with qualified nurses and visiting doctors",
    image: PLACEHOLDER_IMAGES.sportsComplex,
  },
  {
    icon: Music,
    title: "Arts & Music Center",
    description: "Creative spaces for arts, music, and cultural activities",
    image: PLACEHOLDER_IMAGES.artsCenter,
  },
  {
    icon: Wifi,
    title: "ICT Center",
    description: "Modern computer lab with high-speed internet connectivity",
    image: PLACEHOLDER_IMAGES.ictCenter,
  },
];

const facilityStats = [
  { number: "40+", label: "Classrooms" },
  { number: "8", label: "Science Labs" },
  { number: "50,000+", label: "Library Books" },
  { number: "24/7", label: "Security & Medical" },
];

export function FacilitiesSection() {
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
            Campus Facilities
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            World-Class{" "}
            <span style={{ color: colors.text.cream }}>Infrastructure</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our state-of-the-art facilities provide students with the best
            environment for learning, recreation, and personal development,
            supporting academic excellence and holistic growth.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {facilities.map((facility, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image */}
              <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <facility.icon size={24} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div
                className="p-4 rounded-lg border transition-all duration-300"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.card.backgroundElevated;
                  e.currentTarget.style.borderColor = colors.card.borderHover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.card.background;
                  e.currentTarget.style.borderColor = colors.card.border;
                }}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <facility.icon
                    size={20}
                    style={{ color: colors.icon.accent }}
                  />
                  <h3
                    className="font-bold"
                    style={{ color: colors.text.primary }}
                  >
                    {facility.title}
                  </h3>
                </div>
                <p className="text-sm" style={{ color: colors.text.secondary }}>
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div
          className="rounded-2xl p-8 border"
          style={{
            backgroundColor: colors.card.background,
            borderColor: colors.card.border,
          }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {facilityStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: colors.text.accent }}
                >
                  {stat.number}
                </div>
                <div
                  className="text-sm font-medium"
                  style={{ color: colors.text.secondary }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/facilities"
            className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
            style={{
              backgroundColor: colors.button.primary.bg,
              color: colors.button.primary.text,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor =
                colors.button.primary.bgHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = colors.button.primary.bg;
            }}
          >
            Explore All Facilities
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}

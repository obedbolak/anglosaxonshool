// components/about/CampusOverviewSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  MapPin,
  Car,
  Plane,
  Bus,
  Trees,
  Building,
  Shield,
  ArrowRight,
} from "lucide-react";

const campusFeatures = [
  {
    title: "Academic Blocks",
    description:
      "40+ modern classrooms with state-of-the-art teaching facilities",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
    icon: Building,
  },
  {
    title: "Boarding Facilities",
    description:
      "Comfortable dormitories with modern amenities for 450+ students",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
    icon: Building,
  },
  {
    title: "Sports Complex",
    description:
      "Comprehensive sports facilities including football field and courts",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    icon: Building,
  },
  {
    title: "Science Laboratories",
    description:
      "8 fully equipped labs for Physics, Chemistry, Biology, and ICT",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=400&fit=crop",
    icon: Building,
  },
];

const locationInfo = {
  address: "KM 15, Lagos-Ibadan Expressway, Magboro, Ogun State, Nigeria",
  coordinates: "6.6440° N, 3.3715° E",
  accessibility: [
    {
      mode: "By Air",
      description: "45 minutes from Murtala Muhammed International Airport",
      icon: Plane,
    },
    {
      mode: "By Road",
      description: "Easily accessible via Lagos-Ibadan Expressway",
      icon: Car,
    },
    {
      mode: "Public Transport",
      description: "Regular bus services from Lagos and surrounding areas",
      icon: Bus,
    },
  ],
};

const campusStats = [
  { value: "50", label: "Acres Campus" },
  { value: "40+", label: "Buildings" },
  { value: "24/7", label: "Security" },
  { value: "100%", label: "Green Energy" },
];

export function CampusOverviewSection() {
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
            Our Campus
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            A Beautiful{" "}
            <span style={{ color: colors.text.cream }}>
              Learning Environment
            </span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our expansive campus provides a safe, modern, and inspiring
            environment where students can learn, grow, and thrive in all
            aspects of their educational journey.
          </p>
        </div>

        {/* Campus Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {campusFeatures.map((feature, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image */}
              <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <feature.icon size={32} className="text-white" />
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
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: colors.text.primary }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm" style={{ color: colors.text.secondary }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Location & Accessibility */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Location Info */}
          <div>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ color: colors.text.primary }}
            >
              Strategic Location
            </h3>

            <div
              className="p-6 rounded-lg border mb-6"
              style={{
                backgroundColor: colors.card.backgroundElevated,
                borderColor: colors.card.border,
              }}
            >
              <div className="flex items-start space-x-3 mb-4">
                <MapPin
                  size={24}
                  style={{ color: colors.icon.accent }}
                  className="flex-shrink-0 mt-1"
                />
                <div>
                  <h4
                    className="font-semibold mb-2"
                    style={{ color: colors.text.primary }}
                  >
                    Address
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: colors.text.secondary }}
                  >
                    {locationInfo.address}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <p
                  className="text-xs font-medium"
                  style={{ color: colors.text.secondary }}
                >
                  Coordinates: {locationInfo.coordinates}
                </p>
              </div>
            </div>

            {/* Campus Stats */}
            <div className="grid grid-cols-2 gap-4">
              {campusStats.map((stat, index) => (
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
                    {stat.value}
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

          {/* Accessibility */}
          <div>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ color: colors.text.primary }}
            >
              Easy Access
            </h3>

            <div className="space-y-4 mb-6">
              {locationInfo.accessibility.map((access, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 rounded-lg border"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: colors.interactive.selected }}
                  >
                    <access.icon
                      size={20}
                      style={{ color: colors.icon.accent }}
                    />
                  </div>
                  <div>
                    <h4
                      className="font-semibold mb-1"
                      style={{ color: colors.text.primary }}
                    >
                      {access.mode}
                    </h4>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {access.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Campus Safety */}
            <div
              className="p-6 rounded-lg border"
              style={{
                backgroundColor: colors.status.successBg,
                borderColor: colors.status.successBorder,
              }}
            >
              <div className="flex items-center space-x-3 mb-3">
                <Shield size={24} style={{ color: colors.status.success }} />
                <h4
                  className="font-bold"
                  style={{ color: colors.status.successText }}
                >
                  Safe & Secure Environment
                </h4>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: colors.status.successText }}
              >
                Our campus features 24/7 security, controlled access points,
                CCTV surveillance, and emergency response systems to ensure the
                safety and well-being of all students and staff.
              </p>
            </div>
          </div>
        </div>

        {/* Virtual Tour CTA */}
        <div
          className="p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <Trees
            size={48}
            style={{ color: colors.icon.accent }}
            className="mx-auto mb-4"
          />
          <h3
            className="text-2xl font-bold mb-4"
            style={{ color: colors.text.primary }}
          >
            Explore Our Beautiful Campus
          </h3>
          <p
            className="text-lg leading-relaxed max-w-2xl mx-auto mb-6"
            style={{ color: colors.text.secondary }}
          >
            Take a virtual tour of our facilities or schedule an in-person visit
            to experience the inspiring environment where your child will learn
            and grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/virtual-tour"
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
              Virtual Tour
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link
              href="/contact"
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
              Schedule Visit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

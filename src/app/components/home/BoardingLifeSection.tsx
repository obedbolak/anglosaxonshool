// components/home/BoardingLifeSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Home,
  Utensils,
  Shield,
  Clock,
  Users,
  Heart,
  ArrowRight,
} from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

const boardingFeatures = [
  {
    icon: Home,
    title: "Comfortable Accommodation",
    description:
      "Modern dormitories with proper ventilation, study areas, and storage facilities",
  },
  {
    icon: Utensils,
    title: "Nutritious Meals",
    description:
      "Balanced meals prepared by professional chefs with dietary considerations",
  },
  {
    icon: Shield,
    title: "24/7 Security",
    description:
      "Round-the-clock security and supervision for student safety and peace of mind",
  },
  {
    icon: Clock,
    title: "Structured Schedule",
    description:
      "Well-organized daily routines that balance academics, recreation, and rest",
  },
  {
    icon: Users,
    title: "House System",
    description:
      "Organized house system with housemasters fostering brotherhood and healthy competition",
  },
  {
    icon: Heart,
    title: "Pastoral Care",
    description:
      "Dedicated counseling and spiritual guidance for holistic student development",
  },
];

export function BoardingLifeSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.primary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main Image */}
              <div className="col-span-2 relative h-64 rounded-xl overflow-hidden">
                <Image
                  src={PLACEHOLDER_IMAGES.boardingDormitory}
                  alt="Student dormitory"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Secondary Images */}
              <div className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src={PLACEHOLDER_IMAGES.diningHall}
                  alt="Dining hall"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src={PLACEHOLDER_IMAGES.studyRoom}
                  alt="Study room"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Statistics Overlay */}
            <div
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
                boxShadow: `0 10px 25px ${colors.card.shadow}`,
              }}
            >
              <div className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{ color: colors.text.accent }}
                >
                  450+
                </div>
                <div
                  className="text-sm font-medium"
                  style={{ color: colors.text.secondary }}
                >
                  Boarding Students
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="mb-8">
              <span
                className="text-sm font-semibold uppercase tracking-wider"
                style={{ color: colors.text.accent }}
              >
                Boarding Life
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold mt-2 mb-6"
                style={{ color: colors.text.primary }}
              >
                A Home Away from{" "}
                <span style={{ color: colors.text.cream }}>Home</span>
              </h2>
              <p
                className="text-lg leading-relaxed"
                style={{ color: colors.text.secondary }}
              >
                Our boarding facilities provide a safe, nurturing environment
                where students develop independence, form lifelong friendships,
                and experience personal growth under the guidance of dedicated
                house staff.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {boardingFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: colors.interactive.selected }}
                  >
                    <feature.icon
                      size={20}
                      style={{ color: colors.icon.accent }}
                    />
                  </div>
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: colors.text.primary }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Daily Schedule Preview */}
            <div
              className="p-6 rounded-lg border mb-8"
              style={{
                backgroundColor: colors.card.backgroundElevated,
                borderColor: colors.card.border,
              }}
            >
              <h3
                className="font-bold mb-4"
                style={{ color: colors.text.primary }}
              >
                Daily Schedule Highlights
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: colors.text.secondary }}>
                    Wake Up & Morning Prayers
                  </span>
                  <span style={{ color: colors.text.accent }}>5:30 AM</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: colors.text.secondary }}>
                    Breakfast
                  </span>
                  <span style={{ color: colors.text.accent }}>6:30 AM</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: colors.text.secondary }}>Classes</span>
                  <span style={{ color: colors.text.accent }}>
                    8:00 AM - 3:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: colors.text.secondary }}>
                    Study Period
                  </span>
                  <span style={{ color: colors.text.accent }}>
                    7:00 PM - 9:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: colors.text.secondary }}>
                    Lights Out
                  </span>
                  <span style={{ color: colors.text.accent }}>10:00 PM</span>
                </div>
              </div>
            </div>

            <Link
              href="/boarding-life"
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
              Explore Boarding Life
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

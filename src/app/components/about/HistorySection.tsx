// components/about/HistorySection.tsx
"use client";

import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { Calendar, Users, Award, Building } from "lucide-react";

const milestones = [
  {
    year: "2008",
    title: "School Founded",
    description:
      "Christ the King Anglo-Saxon Boarding College was established with a vision to provide quality education.",
    icon: Building,
  },
  {
    year: "2010",
    title: "First Graduation Class",
    description:
      "Our pioneer students graduated with excellent WAEC results, setting the standard for future classes.",
    icon: Award,
  },
  {
    year: "2015",
    title: "Campus Expansion",
    description:
      "Major infrastructure development including new dormitories, laboratories, and sports facilities.",
    icon: Building,
  },
  {
    year: "2018",
    title: "10 Years of Excellence",
    description:
      "Celebrated a decade of academic excellence with over 1000 successful graduates.",
    icon: Users,
  },
  {
    year: "2020",
    title: "Digital Learning Initiative",
    description:
      "Implemented comprehensive e-learning platforms to enhance educational delivery.",
    icon: Building,
  },
  {
    year: "2024",
    title: "Current Achievement",
    description:
      "Maintaining 98% WAEC pass rate with students gaining admission to top universities.",
    icon: Award,
  },
];

export function HistorySection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.primary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div>
            <span
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: colors.text.accent }}
            >
              Our Journey
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold mt-2 mb-6"
              style={{ color: colors.text.primary }}
            >
              A Legacy of{" "}
              <span style={{ color: colors.text.cream }}>Excellence</span>
            </h2>

            <div
              className="text-lg leading-relaxed mb-8 space-y-4"
              style={{ color: colors.text.secondary }}
            >
              <p>
                Founded in 2008 by Boh Chong Sam Francis Cho, Christ the King
                Anglo-Saxon Boarding College began as a vision to create an
                educational institution that would combine academic rigor with
                strong moral and spiritual foundation.
              </p>
              <p>
                Over the years, we have grown from a small institution with 50
                students to a thriving boarding school with over 500 students,
                while maintaining our commitment to personalized education and
                character development.
              </p>
              <p>
                Today, our alumni are making significant contributions in
                various fields including medicine, engineering, law, business,
                and public service, both in Nigeria and internationally.
              </p>
            </div>

            {/* Image */}
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop"
                alt="Historical photo of the school"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Content - Timeline */}
          <div>
            <h3
              className="text-2xl font-bold mb-8"
              style={{ color: colors.text.primary }}
            >
              Key Milestones
            </h3>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  {/* Timeline Line */}
                  {index !== milestones.length - 1 && (
                    <div
                      className="absolute left-6 top-12 w-0.5 h-16"
                      style={{ backgroundColor: colors.border.primary }}
                    />
                  )}

                  {/* Content */}
                  <div className="flex items-start space-x-4">
                    {/* Icon */}
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: colors.button.primary.bg }}
                    >
                      <milestone.icon
                        size={20}
                        style={{ color: colors.button.primary.text }}
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span
                          className="text-lg font-bold"
                          style={{ color: colors.text.accent }}
                        >
                          {milestone.year}
                        </span>
                        <h4
                          className="text-lg font-bold"
                          style={{ color: colors.text.primary }}
                        >
                          {milestone.title}
                        </h4>
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: colors.text.secondary }}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

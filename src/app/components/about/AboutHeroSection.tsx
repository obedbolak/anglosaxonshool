// components/about/AboutHeroSection.tsx
"use client";

import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { PLACEHOLDER_IMAGES } from "../../constants/images";
import { Calendar, Users, Award, BookOpen } from "lucide-react";

const quickStats = [
  { icon: Calendar, label: "Established", value: "2008" },
  { icon: Users, label: "Students", value: "500+" },
  { icon: BookOpen, label: "Programs", value: "15+" },
  { icon: Award, label: "Success Rate", value: "98%" },
];

export function AboutHeroSection() {
  const colors = useThemeColors();

  return (
    <section
      className="relative py-20 lg:py-32 overflow-hidden"
      style={{ background: colors.gradient.hero }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&h=1080&fit=crop&crop=center"
          alt="School Campus Overview"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-6">
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: colors.status.infoBg,
                  color: colors.status.infoText,
                  border: `1px solid ${colors.status.infoBorder}`,
                }}
              >
                About Our School
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ color: colors.text.primary }}
            >
              Nurturing{" "}
              <span style={{ color: colors.text.cream }}>Excellence</span> Since
              2008
            </h1>

            <p
              className="text-lg md:text-xl mb-8 leading-relaxed"
              style={{ color: colors.text.secondary }}
            >
              Christ the King Anglo-Saxon Boarding College has been at the
              forefront of quality education, combining academic excellence with
              character development to produce well-rounded individuals who
              excel in their chosen fields.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {quickStats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start mb-2">
                    <stat.icon
                      size={24}
                      style={{ color: colors.icon.accent }}
                    />
                  </div>
                  <div
                    className="text-2xl font-bold"
                    style={{ color: colors.text.primary }}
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

          {/* Right Content - Image Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-40 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop"
                    alt="Campus building"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=200&fit=crop"
                    alt="Classroom"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=200&fit=crop"
                    alt="Students learning"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-40 rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop"
                    alt="Sports facilities"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

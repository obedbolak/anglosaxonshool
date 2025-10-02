// components/campus-life/DailyScheduleSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Sun,
  BookOpen,
  Utensils,
  Clock,
  Moon,
  Users,
  Heart,
  Coffee,
} from "lucide-react";

const weekdaySchedule = [
  {
    time: "5:30 AM",
    activity: "Wake Up Bell",
    description: "Morning preparation and personal hygiene",
    icon: Sun,
  },
  {
    time: "6:00 AM",
    activity: "Morning Prayers",
    description: "School-wide devotion and reflection",
    icon: Heart,
  },
  {
    time: "6:30 AM",
    activity: "Physical Exercise",
    description: "Morning PT and fitness activities",
    icon: Users,
  },
  {
    time: "7:00 AM",
    activity: "Breakfast",
    description: "Nutritious morning meal in dining hall",
    icon: Coffee,
  },
  {
    time: "7:45 AM",
    activity: "Prep Time",
    description: "Room preparation and assembly",
    icon: Clock,
  },
  {
    time: "8:00 AM",
    activity: "Morning Assembly",
    description: "Daily announcements and national anthem",
    icon: Users,
  },
  {
    time: "8:30 AM - 12:30 PM",
    activity: "Morning Classes",
    description: "Core academic subjects (4 periods)",
    icon: BookOpen,
  },
  {
    time: "12:30 PM",
    activity: "Lunch Break",
    description: "Main meal and rest period",
    icon: Utensils,
  },
  {
    time: "1:30 PM - 3:30 PM",
    activity: "Afternoon Classes",
    description: "Continued academic instruction",
    icon: BookOpen,
  },
  {
    time: "3:30 PM - 5:00 PM",
    activity: "Co-curricular Activities",
    description: "Sports, clubs, and societies",
    icon: Users,
  },
  {
    time: "5:00 PM",
    activity: "Study Time/Prep",
    description: "Supervised homework and study",
    icon: BookOpen,
  },
  {
    time: "6:30 PM",
    activity: "Dinner",
    description: "Evening meal and social time",
    icon: Utensils,
  },
  {
    time: "7:30 PM - 9:30 PM",
    activity: "Evening Study",
    description: "Mandatory prep time with supervision",
    icon: BookOpen,
  },
  {
    time: "9:30 PM",
    activity: "Personal Time",
    description: "Relaxation and preparation for bed",
    icon: Clock,
  },
  {
    time: "10:00 PM",
    activity: "Lights Out",
    description: "Rest time for younger students",
    icon: Moon,
  },
  {
    time: "10:30 PM",
    activity: "Senior Lights Out",
    description: "Rest time for senior students",
    icon: Moon,
  },
];

const weekendSchedule = [
  {
    day: "Saturday",
    activities: [
      "Late wake up (7:00 AM)",
      "Extended breakfast",
      "Room cleaning and inspection",
      "Sports competitions",
      "Cultural activities",
      "Movie time/Entertainment",
      "Early rest (9:30 PM)",
    ],
  },
  {
    day: "Sunday",
    activities: [
      "Chapel service (8:00 AM)",
      "Late breakfast",
      "Personal laundry time",
      "Family visiting hours",
      "Recreational activities",
      "Study time for seniors",
      "Early preparation for week",
    ],
  },
];

const specialPrograms = [
  {
    name: "Exam Periods",
    description: "Modified schedule during GCE and internal examinations",
    modifications: [
      "Extended study hours",
      "Reduced co-curricular activities",
      "Special meals",
      "Quiet zones enforced",
    ],
  },
  {
    name: "Cultural Weeks",
    description: "Special programming during cultural celebrations",
    modifications: [
      "Cultural performances",
      "Traditional meals",
      "Regional showcases",
      "Community events",
    ],
  },
  {
    name: "Holiday Preparations",
    description: "Adjusted schedule before school holidays",
    modifications: [
      "Travel arrangements",
      "Final assessments",
      "Dormitory closure prep",
      "Parent meetings",
    ],
  },
];

export function DailyScheduleSection() {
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
            Structured Living
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Daily <span style={{ color: colors.text.cream }}>Schedule</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our well-structured daily schedule balances academic excellence with
            character development, recreation, and adequate rest for optimal
            student growth.
          </p>
        </div>

        {/* Weekday Schedule */}
        <div className="mb-16">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Monday - Friday Schedule
          </h3>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {weekdaySchedule.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 rounded-lg border transition-all duration-300 hover:shadow-md"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.card.backgroundElevated;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.card.background;
                  }}
                >
                  {/* Time */}
                  <div className="flex-shrink-0 w-24">
                    <span
                      className="text-sm font-bold"
                      style={{ color: colors.text.accent }}
                    >
                      {item.time}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="flex-shrink-0 mx-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: colors.interactive.selected }}
                    >
                      <item.icon
                        size={18}
                        style={{ color: colors.icon.accent }}
                      />
                    </div>
                  </div>

                  {/* Activity Details */}
                  <div className="flex-1">
                    <h4
                      className="font-semibold mb-1"
                      style={{ color: colors.text.primary }}
                    >
                      {item.activity}
                    </h4>
                    <p
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekend Schedule */}
        <div className="mb-16">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Weekend Schedule
          </h3>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {weekendSchedule.map((weekend, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border"
                style={{
                  backgroundColor: colors.card.backgroundElevated,
                  borderColor: colors.card.border,
                }}
              >
                <h4
                  className="text-xl font-bold mb-4 text-center"
                  style={{ color: colors.text.primary }}
                >
                  {weekend.day}
                </h4>

                <ul className="space-y-3">
                  {weekend.activities.map((activity, actIndex) => (
                    <li key={actIndex} className="flex items-center space-x-3">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: colors.status.success }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        {activity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Special Programs */}
        <div>
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Special Schedule Adaptations
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {specialPrograms.map((program, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.card.backgroundElevated;
                  e.currentTarget.style.borderColor = colors.card.borderHover;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    colors.card.background;
                  e.currentTarget.style.borderColor = colors.card.border;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <h4
                  className="text-lg font-bold mb-3"
                  style={{ color: colors.text.primary }}
                >
                  {program.name}
                </h4>

                <p
                  className="text-sm mb-4"
                  style={{ color: colors.text.secondary }}
                >
                  {program.description}
                </p>

                <ul className="space-y-2">
                  {program.modifications.map((modification, modIndex) => (
                    <li key={modIndex} className="flex items-center space-x-2">
                      <Clock size={12} style={{ color: colors.icon.accent }} />
                      <span
                        className="text-xs"
                        style={{ color: colors.text.secondary }}
                      >
                        {modification}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule Benefits */}
        <div
          className="mt-16 p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <Clock
            size={48}
            style={{ color: colors.icon.accent }}
            className="mx-auto mb-4"
          />
          <h3
            className="text-2xl font-bold mb-4"
            style={{ color: colors.text.primary }}
          >
            Benefits of Structured Living
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div>
              <h4
                className="font-semibold mb-2"
                style={{ color: colors.text.primary }}
              >
                Academic Success
              </h4>
              <p className="text-sm" style={{ color: colors.text.secondary }}>
                Dedicated study periods ensure consistent academic progress and
                preparation for examinations.
              </p>
            </div>
            <div>
              <h4
                className="font-semibold mb-2"
                style={{ color: colors.text.primary }}
              >
                Character Development
              </h4>
              <p className="text-sm" style={{ color: colors.text.secondary }}>
                Structured routines build discipline, responsibility, and time
                management skills.
              </p>
            </div>
            <div>
              <h4
                className="font-semibold mb-2"
                style={{ color: colors.text.primary }}
              >
                Holistic Growth
              </h4>
              <p className="text-sm" style={{ color: colors.text.secondary }}>
                Balance of academics, sports, culture, and spiritual development
                for well-rounded education.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

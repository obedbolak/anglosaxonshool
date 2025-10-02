// components/campus-life/CulturalActivitiesSection.tsx
"use client";

import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Music,
  Users,
  Globe,
  Calendar,
  Star,
  Heart,
  Flag,
  Mic,
} from "lucide-react";

const culturalEvents = [
  {
    name: "Cameroon Cultural Week",
    description:
      "Annual celebration of Cameroon's diverse ethnic groups and traditions",
    activities: [
      "Traditional dances",
      "Cultural exhibitions",
      "Local cuisine festival",
      "Language competitions",
    ],
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    period: "May",
  },
  {
    name: "International Day",
    description:
      "Celebrating global cultures and promoting international understanding",
    activities: [
      "Country presentations",
      "International food fair",
      "Cultural performances",
      "Language exchange",
    ],
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    period: "September",
  },
  {
    name: "Anglophone Heritage Festival",
    description: "Celebrating the rich heritage of English-speaking Cameroon",
    activities: [
      "Poetry recitations",
      "Traditional storytelling",
      "Folk music",
      "Art exhibitions",
    ],
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    period: "October",
  },
  {
    name: "Christmas & New Year Celebrations",
    description: "Festive celebrations bringing together the school community",
    activities: [
      "Carol services",
      "Christmas drama",
      "Cultural dances",
      "Gift exchanges",
    ],
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop",
    period: "December",
  },
];

const clubs = [
  {
    name: "Bilingual Club",
    description:
      "Promoting English-French bilingualism through interactive activities",
    activities: [
      "Language exchange",
      "Translation competitions",
      "Bilingual debates",
      "Cultural immersion",
    ],
    icon: Globe,
    color: "#3B82F6",
  },
  {
    name: "Traditional Dance Troupe",
    description: "Learning and performing traditional Cameroonian dances",
    activities: [
      "Makossa dance",
      "Bikutsi performances",
      "Regional folk dances",
      "Cultural festivals",
    ],
    icon: Music,
    color: "#10B981",
  },
  {
    name: "Debate Society",
    description: "Developing public speaking and critical thinking skills",
    activities: [
      "Inter-school debates",
      "Model UN",
      "Public speaking contests",
      "Current affairs discussions",
    ],
    icon: Mic,
    color: "#F59E0B",
  },
  {
    name: "Community Service Club",
    description:
      "Serving the local Bamenda community through various initiatives",
    activities: [
      "Community cleanups",
      "Elderly care visits",
      "Educational outreach",
      "Environmental projects",
    ],
    icon: Heart,
    color: "#EF4444",
  },
  {
    name: "Drama & Arts Society",
    description: "Exploring creative expression through drama and visual arts",
    activities: [
      "School productions",
      "Art exhibitions",
      "Creative writing",
      "Film making",
    ],
    icon: Star,
    color: "#8B5CF6",
  },
  {
    name: "Cultural Heritage Club",
    description: "Preserving and promoting Cameroon's rich cultural heritage",
    activities: [
      "Heritage research",
      "Museum visits",
      "Cultural documentation",
      "Storytelling sessions",
    ],
    icon: Flag,
    color: "#06B6D4",
  },
];

const regionalDiversity = [
  {
    region: "North West Region",
    features: [
      "Grassfield culture",
      "Traditional kingdoms",
      "Agro-pastoral lifestyle",
      "Craft traditions",
    ],
    representation: "40%",
  },
  {
    region: "South West Region",
    features: [
      "Coastal traditions",
      "Fishing communities",
      "Forest cultures",
      "Modern urban life",
    ],
    representation: "25%",
  },
  {
    region: "Centre & South",
    features: [
      "Ewondo traditions",
      "Forest communities",
      "Urban Yaoundé culture",
      "Academic traditions",
    ],
    representation: "20%",
  },
  {
    region: "Other Regions",
    features: [
      "Northern traditions",
      "Sahel cultures",
      "East & West diversity",
      "International students",
    ],
    representation: "15%",
  },
];

export function CulturalActivitiesSection() {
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
            Cultural Life
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Celebrating{" "}
            <span style={{ color: colors.text.cream }}>
              Cameroon's Diversity
            </span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our campus embraces Cameroon's rich cultural heritage while
            promoting global citizenship. Students from all regions of Cameroon
            and beyond come together to learn, celebrate, and grow.
          </p>
        </div>

        {/* Cultural Events */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Annual Cultural Events
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {culturalEvents.map((event, index) => (
              <div
                key={index}
                className="group rounded-xl overflow-hidden border transition-all duration-300 hover:shadow-lg"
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
                  e.currentTarget.style.backgroundColor =
                    colors.card.background;
                  e.currentTarget.style.borderColor = colors.card.border;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Image */}
                <div className="relative h-48">
                  <Image
                    src={event.image}
                    alt={event.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <span
                      className="px-3 py-1 rounded-full text-sm font-medium"
                      style={{
                        backgroundColor: colors.button.primary.bg,
                        color: colors.button.primary.text,
                      }}
                    >
                      {event.period}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h4
                    className="text-xl font-bold mb-3"
                    style={{ color: colors.text.primary }}
                  >
                    {event.name}
                  </h4>
                  <p
                    className="text-sm mb-4"
                    style={{ color: colors.text.secondary }}
                  >
                    {event.description}
                  </p>

                  <div className="space-y-2">
                    <h5
                      className="text-sm font-semibold"
                      style={{ color: colors.text.accent }}
                    >
                      Activities:
                    </h5>
                    <div className="grid grid-cols-2 gap-2">
                      {event.activities.map((activity, actIndex) => (
                        <div
                          key={actIndex}
                          className="flex items-center space-x-2"
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: colors.status.success }}
                          />
                          <span
                            className="text-xs"
                            style={{ color: colors.text.secondary }}
                          >
                            {activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cultural Clubs */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Cultural Clubs & Societies
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clubs.map((club, index) => (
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
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${club.color}15` }}
                >
                  <club.icon size={24} style={{ color: club.color }} />
                </div>

                <h4
                  className="text-lg font-bold mb-3"
                  style={{ color: colors.text.primary }}
                >
                  {club.name}
                </h4>

                <p
                  className="text-sm mb-4"
                  style={{ color: colors.text.secondary }}
                >
                  {club.description}
                </p>

                <ul className="space-y-1">
                  {club.activities.map((activity, actIndex) => (
                    <li key={actIndex} className="flex items-center space-x-2">
                      <div
                        className="w-1 h-1 rounded-full"
                        style={{ backgroundColor: club.color }}
                      />
                      <span
                        className="text-xs"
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

        {/* Regional Diversity */}
        <div>
          <h3
            className="text-2xl font-bold text-center mb-12"
            style={{ color: colors.text.primary }}
          >
            Regional Diversity at CTK Anglo-Saxon
          </h3>

          <div
            className="p-8 rounded-2xl border"
            style={{
              backgroundColor: colors.card.backgroundElevated,
              borderColor: colors.card.border,
            }}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {regionalDiversity.map((region, index) => (
                <div key={index} className="text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: colors.interactive.selected }}
                  >
                    <span
                      className="text-2xl font-bold"
                      style={{ color: colors.text.accent }}
                    >
                      {region.representation}
                    </span>
                  </div>

                  <h4
                    className="font-bold mb-3"
                    style={{ color: colors.text.primary }}
                  >
                    {region.region}
                  </h4>

                  <ul className="space-y-1">
                    {region.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="text-xs"
                        style={{ color: colors.text.secondary }}
                      >
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p
                className="text-lg font-medium"
                style={{ color: colors.text.primary }}
              >
                "Unity in Diversity" - Our school motto reflects Cameroon's
                national spirit
              </p>
              <p
                className="text-sm mt-2"
                style={{ color: colors.text.secondary }}
              >
                Students from all 10 regions of Cameroon and neighboring
                countries study together
              </p>
            </div>
          </div>
        </div>

        {/* Language Excellence */}
        <div
          className="mt-16 p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: colors.card.backgroundHighlight,
            borderColor: colors.card.border,
          }}
        >
          <Globe
            size={48}
            style={{ color: colors.icon.accent }}
            className="mx-auto mb-4"
          />
          <h3
            className="text-2xl font-bold mb-4"
            style={{ color: colors.text.primary }}
          >
            Bilingual Excellence
          </h3>
          <p
            className="text-lg leading-relaxed max-w-3xl mx-auto"
            style={{ color: colors.text.secondary }}
          >
            As a truly bilingual institution, we celebrate both English and
            French as official languages of Cameroon. Our students graduate
            fluent in both languages, prepared for success in Cameroon's
            bilingual society and international opportunities.
          </p>
          <div className="flex justify-center space-x-8 mt-6">
            <div>
              <div
                className="text-2xl font-bold"
                style={{ color: colors.text.accent }}
              >
                100%
              </div>
              <div className="text-sm" style={{ color: colors.text.secondary }}>
                English Proficiency
              </div>
            </div>
            <div>
              <div
                className="text-2xl font-bold"
                style={{ color: colors.text.accent }}
              >
                85%
              </div>
              <div className="text-sm" style={{ color: colors.text.secondary }}>
                French Fluency
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

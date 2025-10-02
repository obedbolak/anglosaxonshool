// components/home/NewsEventsSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useThemeColors } from "../../hooks/useThemeColors";
import {
  Calendar,
  Clock,
  ArrowRight,
  Users,
  Award,
  BookOpen,
} from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

const newsArticles = [
  {
    id: 1,
    title: "CTK Anglo-Saxon Students Excel in WAEC 2024",
    excerpt:
      "Our students achieved a remarkable 98% pass rate in the 2024 WAEC examinations, with 85% scoring 5 credits and above including English and Mathematics.",
    image: PLACEHOLDER_IMAGES.news.waecResults,
    date: "2024-08-15",
    category: "Academic Achievement",
    readTime: "3 min read",
    author: "Mrs. Sarah Adebayo",
  },
  {
    id: 2,
    title: "New Science Laboratory Complex Inaugurated",
    excerpt:
      "The state-of-the-art science laboratory complex was officially opened, featuring modern equipment for Physics, Chemistry, and Biology practicals.",
    image: PLACEHOLDER_IMAGES.news.labOpening,
    date: "2024-09-10",
    category: "Infrastructure",
    readTime: "4 min read",
    author: "Mr. John Okoye",
  },
  {
    id: 3,
    title: "Inter-House Sports Championship 2024",
    excerpt:
      "The annual inter-house sports competition concluded with House David emerging as overall champions in a thrilling display of athletic prowess.",
    image: PLACEHOLDER_IMAGES.news.sportsChampionship,
    date: "2024-09-20",
    category: "Sports",
    readTime: "5 min read",
    author: "Coach Michael Okafor",
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: "Open Day & School Tour",
    date: "2024-10-15",
    time: "10:00 AM",
    location: "Main Campus",
    description:
      "Visit our campus and learn about our academic programs and facilities.",
    icon: Users,
    color: "#3B82F6",
  },
  {
    id: 2,
    title: "Academic Excellence Awards",
    date: "2024-11-05",
    time: "2:00 PM",
    location: "School Auditorium",
    description:
      "Celebrating outstanding academic achievements of our students.",
    icon: Award,
    color: "#10B981",
  },
  {
    id: 3,
    title: "Parent-Teacher Conference",
    date: "2024-11-20",
    time: "9:00 AM",
    location: "Various Classrooms",
    description:
      "Quarterly meeting to discuss student progress and development.",
    icon: BookOpen,
    color: "#F59E0B",
  },
];

export function NewsEventsSection() {
  const colors = useThemeColors();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
            News & Events
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Stay Updated with{" "}
            <span style={{ color: colors.text.cream }}>School Life</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Keep up with the latest news, achievements, and upcoming events at
            Christ the King Anglo-Saxon Boarding College.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* News Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h3
                className="text-2xl font-bold"
                style={{ color: colors.text.primary }}
              >
                Latest News
              </h3>
              <Link
                href="/news"
                className="text-sm font-medium flex items-center"
                style={{ color: colors.text.accent }}
              >
                View All News
                <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>

            <div className="space-y-8">
              {newsArticles.map((article) => (
                <article key={article.id} className="group cursor-pointer">
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Image */}
                    <div className="relative h-48 md:h-32 rounded-lg overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    {/* Content */}
                    <div className="md:col-span-2">
                      <div className="flex items-center space-x-4 mb-2">
                        <span
                          className="px-2 py-1 rounded text-xs font-medium"
                          style={{
                            backgroundColor: colors.status.infoBg,
                            color: colors.status.infoText,
                          }}
                        >
                          {article.category}
                        </span>
                        <div className="flex items-center space-x-2 text-xs">
                          <Calendar
                            size={14}
                            style={{ color: colors.icon.secondary }}
                          />
                          <span style={{ color: colors.text.secondary }}>
                            {formatDate(article.date)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <Clock
                            size={14}
                            style={{ color: colors.icon.secondary }}
                          />
                          <span style={{ color: colors.text.secondary }}>
                            {article.readTime}
                          </span>
                        </div>
                      </div>

                      <h4
                        className="text-lg font-bold mb-2 group-hover:underline"
                        style={{ color: colors.text.primary }}
                      >
                        {article.title}
                      </h4>

                      <p
                        className="text-sm leading-relaxed mb-3"
                        style={{ color: colors.text.secondary }}
                      >
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs"
                          style={{ color: colors.text.secondary }}
                        >
                          By {article.author}
                        </span>
                        <span
                          className="text-xs font-medium"
                          style={{ color: colors.text.accent }}
                        >
                          Read More →
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Events Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3
                className="text-2xl font-bold"
                style={{ color: colors.text.primary }}
              >
                Upcoming Events
              </h3>
              <Link
                href="/events"
                className="text-sm font-medium flex items-center"
                style={{ color: colors.text.accent }}
              >
                View All
                <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>

            <div className="space-y-6">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-6 rounded-lg border transition-all duration-300 hover:shadow-lg cursor-pointer"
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
                  <div className="flex items-start space-x-4">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${event.color}15` }}
                    >
                      <event.icon size={24} style={{ color: event.color }} />
                    </div>

                    <div className="flex-1">
                      <h4
                        className="font-bold mb-2"
                        style={{ color: colors.text.primary }}
                      >
                        {event.title}
                      </h4>

                      <div className="space-y-1 mb-3">
                        <div className="flex items-center space-x-2 text-sm">
                          <Calendar
                            size={14}
                            style={{ color: colors.icon.secondary }}
                          />
                          <span style={{ color: colors.text.secondary }}>
                            {formatDate(event.date)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Clock
                            size={14}
                            style={{ color: colors.icon.secondary }}
                          />
                          <span style={{ color: colors.text.secondary }}>
                            {event.time} • {event.location}
                          </span>
                        </div>
                      </div>

                      <p
                        className="text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div
              className="mt-8 p-6 rounded-lg border"
              style={{
                backgroundColor: colors.card.backgroundHighlight,
                borderColor: colors.card.border,
              }}
            >
              <h4
                className="font-bold mb-2"
                style={{ color: colors.text.primary }}
              >
                Stay Informed
              </h4>
              <p
                className="text-sm mb-4"
                style={{ color: colors.text.secondary }}
              >
                Subscribe to our newsletter for the latest updates, news, and
                events.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 rounded border text-sm"
                  style={{
                    backgroundColor: colors.input.background,
                    borderColor: colors.input.border,
                    color: colors.input.text,
                  }}
                />
                <button
                  className="w-full px-4 py-2 rounded font-semibold text-sm transition-colors duration-200"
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
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

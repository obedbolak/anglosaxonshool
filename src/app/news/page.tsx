// app/news/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useThemeColors } from "../hooks/useThemeColors";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../constants/images";

// Types
interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  author?: string;
}

// Mock data
const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "CKC Students Win National Science Olympiad",
    excerpt:
      "Our talented students brought home gold medals from the National Science Olympiad, showcasing exceptional problem-solving skills and scientific knowledge.",
    category: "Achievements",
    date: "2025-09-28",
    readTime: "5 min read",
    image: PLACEHOLDER_IMAGES.news.waecResults,
    featured: true,
    author: "Dr. Sarah Johnson",
  },
  {
    id: "2",
    title: "New State-of-the-Art Laboratory Inauguration",
    excerpt:
      "CKC proudly inaugurates its new STEM laboratory equipped with cutting-edge technology to enhance hands-on learning experiences.",
    category: "Facilities",
    date: "2025-09-25",
    readTime: "4 min read",
    image: PLACEHOLDER_IMAGES.news.labOpening,
    featured: true,
    author: "Principal Mark Williams",
  },
  {
    id: "3",
    title: "Annual Sports Day Celebration 2025",
    excerpt:
      "Students demonstrated exceptional sportsmanship and athletic prowess during our annual sports day filled with exciting competitions.",
    category: "Events",
    date: "2025-09-20",
    readTime: "6 min read",
    image: PLACEHOLDER_IMAGES.news.sportsChampionship,
    author: "Coach Robert Chen",
  },
  {
    id: "4",
    title: "International Exchange Program Announcement",
    excerpt:
      "CKC launches new international exchange program offering students opportunities to study abroad and experience diverse cultures.",
    category: "Programs",
    date: "2025-09-18",
    readTime: "7 min read",
    image: PLACEHOLDER_IMAGES.boardingFacilities,
    author: "Ms. Emily Parker",
  },
  {
    id: "5",
    title: "Alumni Success Story: Tech Entrepreneur Returns",
    excerpt:
      "Distinguished alumnus shares inspiring journey from CKC classroom to founding a successful tech startup valued at millions.",
    category: "Alumni",
    date: "2025-09-15",
    readTime: "8 min read",
    image: PLACEHOLDER_IMAGES.graduationCeremony,
    author: "Alumni Relations",
  },
  {
    id: "6",
    title: "Drama Club's Outstanding Theatre Performance",
    excerpt:
      "The annual theatrical production received standing ovations, showcasing the artistic talents of our drama students.",
    category: "Arts & Culture",
    date: "2025-09-12",
    readTime: "5 min read",
    image: PLACEHOLDER_IMAGES.artsCenter,
    author: "Ms. Jennifer Lee",
  },
];

const categories = [
  "All",
  "Achievements",
  "Events",
  "Facilities",
  "Programs",
  "Alumni",
  "Arts & Culture",
];

export default function NewsPage() {
  const colors = useThemeColors();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = newsArticles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = filteredArticles.filter(
    (article) => article.featured
  );
  const regularArticles = filteredArticles.filter(
    (article) => !article.featured
  );

  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative py-20 lg:py-32 overflow-hidden"
        style={{ backgroundColor: colors.background.secondary }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-6"
              style={{ color: colors.text.primary }}
            >
              Latest News & Updates
            </h1>
            <p
              className="text-lg lg:text-xl mb-8"
              style={{ color: colors.text.secondary }}
            >
              Stay informed about the latest happenings, achievements, and
              events at CKC
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                size={20}
                style={{ color: colors.text.muted }}
              />
              <input
                type="text"
                placeholder="Search news articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-200"
                style={{
                  backgroundColor: colors.background.primary,
                  borderColor: colors.border.accent,
                  color: colors.text.primary,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section
        className="sticky top-16 lg:top-20 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: colors.background.primary + "f0",
          borderColor: colors.border.accent,
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor:
                    selectedCategory === category
                      ? colors.card.background
                      : colors.background.secondary,
                  color:
                    selectedCategory === category
                      ? "#ffffff"
                      : colors.text.secondary,
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section
          className="py-16 lg:py-24"
          style={{ backgroundColor: colors.background.primary }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-3xl lg:text-4xl font-bold mb-12 text-center"
              style={{ color: colors.text.primary }}
            >
              Featured Stories
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/news/${article.id}`}
                  className="group"
                >
                  <article
                    className="rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-2xl"
                    style={{
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.accent,
                    }}
                  >
                    <div className="relative h-64 lg:h-80 overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: colors.background.accent,
                            color: "#ffffff",
                          }}
                        >
                          {article.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 lg:p-8">
                      <div className="flex items-center gap-4 mb-4 text-sm">
                        <div
                          className="flex items-center gap-1"
                          style={{ color: colors.text.muted }}
                        >
                          <Calendar size={16} />
                          <span>
                            {new Date(article.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div
                          className="flex items-center gap-1"
                          style={{ color: colors.text.muted }}
                        >
                          <Clock size={16} />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      <h3
                        className="text-2xl font-bold mb-3 group-hover:underline"
                        style={{ color: colors.text.primary }}
                      >
                        {article.title}
                      </h3>

                      <p
                        className="mb-4 line-clamp-3"
                        style={{ color: colors.text.secondary }}
                      >
                        {article.excerpt}
                      </p>

                      {article.author && (
                        <p
                          className="text-sm mb-4"
                          style={{ color: colors.text.muted }}
                        >
                          By {article.author}
                        </p>
                      )}

                      <div
                        className="flex items-center gap-2 font-semibold group-hover:gap-3 transition-all duration-200"
                        style={{ color: colors.background.accent }}
                      >
                        Read More
                        <ArrowRight size={20} />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Articles Grid */}
      {regularArticles.length > 0 && (
        <section
          className="py-16 lg:py-24"
          style={{ backgroundColor: colors.background.secondary }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-3xl lg:text-4xl font-bold mb-12 text-center"
              style={{ color: colors.text.primary }}
            >
              Recent Articles
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/news/${article.id}`}
                  className="group"
                >
                  <article
                    className="rounded-xl overflow-hidden border transition-all duration-300 hover:shadow-xl h-full flex flex-col"
                    style={{
                      backgroundColor: colors.background.primary,
                      borderColor: colors.border.accent,
                    }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className="px-2 py-1 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: colors.background.accent,
                            color: "#ffffff",
                          }}
                        >
                          {article.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3 text-xs">
                        <div
                          className="flex items-center gap-1"
                          style={{ color: colors.text.muted }}
                        >
                          <Calendar size={14} />
                          <span>
                            {new Date(article.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div
                          className="flex items-center gap-1"
                          style={{ color: colors.text.muted }}
                        >
                          <Clock size={14} />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      <h3
                        className="text-xl font-bold mb-2 group-hover:underline line-clamp-2"
                        style={{ color: colors.text.primary }}
                      >
                        {article.title}
                      </h3>

                      <p
                        className="mb-4 line-clamp-3 flex-1"
                        style={{ color: colors.text.secondary }}
                      >
                        {article.excerpt}
                      </p>

                      {article.author && (
                        <p
                          className="text-xs mb-3"
                          style={{ color: colors.text.muted }}
                        >
                          By {article.author}
                        </p>
                      )}

                      <div
                        className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all duration-200"
                        style={{ color: colors.background.accent }}
                      >
                        Read More
                        <ArrowRight size={18} />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* No Results */}
      {filteredArticles.length === 0 && (
        <section
          className="py-24"
          style={{ backgroundColor: colors.background.primary }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xl" style={{ color: colors.text.secondary }}>
              No articles found. Try adjusting your search or filter.
            </p>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section
        className="py-16 lg:py-24"
        style={{ backgroundColor: colors.background.accent }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Subscribe to our newsletter and never miss an update from CKC
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
              />
              <button
                className="px-8 py-4 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: colors.background.primary,
                  color: colors.text.primary,
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

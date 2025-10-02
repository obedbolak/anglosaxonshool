// components/home/TestimonialsSection.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { PLACEHOLDER_IMAGES } from "../../constants/images";

const testimonials = [
  {
    id: 1,
    name: "Adaora Okafor",
    role: "Alumna, Class of 2022",
    university: "University of Lagos (Medicine)",
    image: PLACEHOLDER_IMAGES.testimonials.student2,
    rating: 5,
    quote:
      "Christ the King Anglo-Saxon Boarding College shaped me into the confident young woman I am today. The teachers were incredibly supportive, and the boarding experience taught me independence and leadership skills that have been invaluable in my university studies.",
  },
  {
    id: 2,
    name: "Mr. Emmanuel Adebayo",
    role: "Parent",
    child: "Father of Temi Adebayo (SS2)",
    image: PLACEHOLDER_IMAGES.testimonials.parent1,
    rating: 5,
    quote:
      "Choosing CTK Anglo-Saxon for my daughter was the best decision we made. The school's focus on both academic excellence and character development is evident in Temi's growth. She's more confident, disciplined, and academically focused than ever before.",
  },
  {
    id: 3,
    name: "David Okoro",
    role: "Current Student",
    class: "SS3 Science Student",
    image: PLACEHOLDER_IMAGES.testimonials.student2,
    rating: 5,
    quote:
      "The teachers here genuinely care about our success. The science laboratories are well-equipped, and the study environment in the boarding house helps me focus on my WAEC preparation. I'm confident about getting into my dream university.",
  },
  {
    id: 4,
    name: "Mrs. Grace Nwankwo",
    role: "Parent",
    child: "Mother of Michael Nwankwo (Alumnus)",
    image: PLACEHOLDER_IMAGES.testimonials.parent2,
    rating: 5,
    quote:
      "My son graduated three years ago and is now studying Engineering at the University of Ibadan. The foundation he received at CTK Anglo-Saxon was exceptional. The school's discipline and academic rigor prepared him well for university life.",
  },
  {
    id: 5,
    name: "Faith Ogbonna",
    role: "Alumna, Class of 2021",
    university: "Covenant University (Computer Science)",
    image: PLACEHOLDER_IMAGES.testimonials.student3,
    rating: 5,
    quote:
      "The ICT program at CTK Anglo-Saxon ignited my passion for technology. The teachers were knowledgeable and the computer lab was always available for practice. The boarding experience also taught me time management and social skills.",
  },
];

export function TestimonialsSection() {
  const colors = useThemeColors();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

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
            Testimonials
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            What Our <span style={{ color: colors.text.cream }}>Community</span>{" "}
            Says
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Hear from our students, parents, and alumni about their
            transformative experiences at Christ the King Anglo-Saxon Boarding
            College.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div
            className="relative p-8 md:p-12 rounded-2xl border"
            style={{
              backgroundColor: colors.card.background,
              borderColor: colors.card.border,
            }}
          >
            {/* Quote Icon */}
            <div className="absolute -top-4 left-8">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: colors.button.primary.bg }}
              >
                <Quote
                  size={16}
                  style={{ color: colors.button.primary.text }}
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-center">
              {/* Profile Image */}
              <div className="relative w-20 h-20 mx-auto mb-6">
                <Image
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  fill
                  className="object-cover rounded-full"
                />
              </div>

              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    style={{ color: colors.status.warning }}
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote
                className="text-lg md:text-xl italic leading-relaxed mb-8"
                style={{ color: colors.text.secondary }}
              >
                "{currentTestimonial.quote}"
              </blockquote>

              {/* Author Info */}
              <div>
                <h3
                  className="text-xl font-bold mb-1"
                  style={{ color: colors.text.primary }}
                >
                  {currentTestimonial.name}
                </h3>
                <p
                  className="text-sm font-medium"
                  style={{ color: colors.text.accent }}
                >
                  {currentTestimonial.role}
                </p>
                {currentTestimonial.university && (
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    {currentTestimonial.university}
                  </p>
                )}
                {currentTestimonial.child && (
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    {currentTestimonial.child}
                  </p>
                )}
                {currentTestimonial.class && (
                  <p
                    className="text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    {currentTestimonial.class}
                  </p>
                )}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{
                backgroundColor: colors.interactive.hover,
                color: colors.text.primary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.button.primary.bg;
                e.currentTarget.style.color = colors.button.primary.text;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.interactive.hover;
                e.currentTarget.style.color = colors.text.primary;
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{
                backgroundColor: colors.interactive.hover,
                color: colors.text.primary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.button.primary.bg;
                e.currentTarget.style.color = colors.button.primary.text;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.interactive.hover;
                e.currentTarget.style.color = colors.text.primary;
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="w-3 h-3 rounded-full transition-colors duration-200"
                style={{
                  backgroundColor:
                    index === currentIndex
                      ? colors.button.primary.bg
                      : colors.border.primary,
                }}
              />
            ))}
          </div>

          {/* Auto-play indicator */}
          <div className="text-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-xs font-medium"
              style={{ color: colors.text.secondary }}
            >
              {isAutoPlaying ? "Pause" : "Play"} auto-rotation
            </button>
          </div>
        </div>

        {/* Testimonial Grid - Alternative View */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="p-6 rounded-lg border transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: colors.card.backgroundElevated,
                borderColor: colors.card.border,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.card.backgroundHighlight;
                e.currentTarget.style.borderColor = colors.card.borderHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  colors.card.backgroundElevated;
                e.currentTarget.style.borderColor = colors.card.border;
              }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative w-12 h-12">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4
                    className="font-semibold"
                    style={{ color: colors.text.primary }}
                  >
                    {testimonial.name}
                  </h4>
                  <p
                    className="text-xs"
                    style={{ color: colors.text.secondary }}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex space-x-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    style={{ color: colors.status.warning }}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p
                className="text-sm leading-relaxed"
                style={{ color: colors.text.secondary }}
              >
                "{testimonial.quote.substring(0, 150)}..."
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

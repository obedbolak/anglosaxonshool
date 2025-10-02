// components/about/LeadershipSection.tsx
"use client";

import Image from "next/image";
import { useThemeColors } from "../../hooks/useThemeColors";
import { Mail, Phone, Linkedin } from "lucide-react";

const leadership = [
  {
    name: "Boh Chong Sam francis Cho",
    position: "Principal & Founder",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "With over 20 years in education, Rev. Dr. Thompson founded the school with a vision to provide holistic education that develops both intellect and character.",
    qualifications:
      "Ph.D. Education, M.Ed. Educational Leadership, B.Ed. English",
    email: "principal@ctkanglosaxon.edu.ng",
    phone: "+234 801 234 5678",
  },
  {
    name: "Mrs. Sarah Adebayo",
    position: "Vice Principal (Academics)",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    bio: "Mrs. Adebayo oversees the academic programs and ensures curriculum delivery meets international standards.",
    qualifications: "M.Ed. Curriculum & Instruction, B.Sc. Mathematics",
    email: "s.adebayo@ctkanglosaxon.edu.ng",
    phone: "+234 801 234 5679",
  },
  {
    name: "Mr. David Okonkwo",
    position: "Vice Principal (Administration)",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "Mr. Okonkwo manages the administrative operations and student welfare programs.",
    qualifications: "MBA Business Administration, B.Sc. Economics",
    email: "d.okonkwo@ctkanglosaxon.edu.ng",
    phone: "+234 801 234 5680",
  },
  {
    name: "Dr. Grace Nwankwo",
    position: "Director of Student Affairs",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    bio: "Dr. Nwankwo leads student development programs and pastoral care initiatives.",
    qualifications: "Ph.D. Psychology, M.Sc. Counseling Psychology",
    email: "g.nwankwo@ctkanglosaxon.edu.ng",
    phone: "+234 801 234 5681",
  },
];

export function LeadershipSection() {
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
            Leadership Team
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-6"
            style={{ color: colors.text.primary }}
          >
            Meet Our <span style={{ color: colors.text.cream }}>Leaders</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            Our experienced leadership team is committed to guiding the school's
            mission and ensuring every student receives the best possible
            education and support.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {leadership.map((leader, index) => (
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
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.card.background;
                e.currentTarget.style.borderColor = colors.card.border;
              }}
            >
              <div className="flex items-start space-x-6">
                {/* Photo */}
                <div className="flex-shrink-0">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ color: colors.text.primary }}
                  >
                    {leader.name}
                  </h3>
                  <p
                    className="text-sm font-semibold mb-3"
                    style={{ color: colors.text.accent }}
                  >
                    {leader.position}
                  </p>
                  <p
                    className="text-sm leading-relaxed mb-3"
                    style={{ color: colors.text.secondary }}
                  >
                    {leader.bio}
                  </p>
                  <p
                    className="text-xs font-medium mb-4"
                    style={{ color: colors.text.secondary }}
                  >
                    <span style={{ color: colors.text.primary }}>
                      Qualifications:{" "}
                    </span>
                    {leader.qualifications}
                  </p>

                  {/* Contact */}
                  <div className="flex flex-col space-y-2">
                    <a
                      href={`mailto:${leader.email}`}
                      className="flex items-center space-x-2 text-xs transition-colors duration-200"
                      style={{ color: colors.text.secondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.text.accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.text.secondary;
                      }}
                    >
                      <Mail size={14} />
                      <span>{leader.email}</span>
                    </a>
                    <a
                      href={`tel:${leader.phone}`}
                      className="flex items-center space-x-2 text-xs transition-colors duration-200"
                      style={{ color: colors.text.secondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.text.accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.text.secondary;
                      }}
                    >
                      <Phone size={14} />
                      <span>{leader.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

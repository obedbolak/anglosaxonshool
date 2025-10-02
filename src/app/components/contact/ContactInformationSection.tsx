// components/contact/ContactInformationSection.tsx
"use client";

import { useThemeColors } from "../../hooks/useThemeColors";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Users,
  MessageCircle,
  Building,
  Car,
} from "lucide-react";

const contactMethods = [
  {
    category: "General Information",
    icon: Phone,
    color: "#3B82F6",
    contacts: [
      { label: "Main Office", value: "+237 675 501 832", type: "phone" },
      { label: "WhatsApp", value: "+237 677 515 009", type: "whatsapp" },
      {
        label: "General Email",
        value: "info@ctkanglosaxon.edu.cm",
        type: "email",
      },
    ],
  },
  {
    category: "Admissions Office",
    icon: Users,
    color: "#10B981",
    contacts: [
      {
        label: "Admissions Hotline",
        value: "+237 675 501 832 ",
        type: "phone",
      },

      {
        label: "Admissions Email",
        value: "admissions@ctkanglosaxon.edu.cm",
        type: "email",
      },
      {
        label: "Applications",
        value: "apply@ctkanglosaxon.edu.cm",
        type: "email",
      },
    ],
  },
  {
    category: "Principal's Office",
    icon: Building,
    color: "#F59E0B",
    contacts: [
      { label: "Principal Direct", value: "+237 677 123 458", type: "phone" },
      {
        label: "Principal Email",
        value: "principal@ctkanglosaxon.edu.cm",
        type: "email",
      },
      {
        label: "Appointments",
        value: "secretary@ctkanglosaxon.edu.cm",
        type: "email",
      },
    ],
  },
  {
    category: "Emergency Contacts",
    icon: MessageCircle,
    color: "#EF4444",
    contacts: [
      { label: "School Nurse", value: "+237 677 123 459", type: "phone" },
      { label: "Security", value: "+237 677 123 460", type: "phone" },
      { label: "Emergency Line", value: "+237 677 123 461", type: "phone" },
    ],
  },
];

const locationDetails = {
  address: "NKolfoulu-Soa, Yaounde, Cameroon",
  coordinates: "5.9597° N, 10.1500° E",
  nearbyLandmarks: [
    "Near Bamenda Commercial Avenue",
    "15 minutes from Bamenda Airport",
    "Close to Regional Hospital Bamenda",
    "Adjacent to University of Bamenda",
  ],
  transportation: [
    "Regular bus services from Douala and Yaounde",
    "Bamenda Airport (15 minutes by car)",
    "Taxi and motorcycle taxi readily available",
    "School transport available from major towns",
  ],
};

export function ContactInformationSection() {
  const colors = useThemeColors();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: colors.background.secondary }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{ color: colors.text.primary }}
          >
            Get in <span style={{ color: colors.text.cream }}>Touch</span>
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: colors.text.secondary }}
          >
            We're here to help with any questions about admissions, academics,
            or life at Christ the King Anglo-Saxon Boarding College.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-8">
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl border"
                  style={{
                    backgroundColor: colors.card.background,
                    borderColor: colors.card.border,
                  }}
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${method.color}15` }}
                    >
                      <method.icon size={24} style={{ color: method.color }} />
                    </div>
                    <h3
                      className="text-xl font-bold"
                      style={{ color: colors.text.primary }}
                    >
                      {method.category}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {method.contacts.map((contact, contactIndex) => (
                      <div key={contactIndex}>
                        <div
                          className="text-sm font-medium mb-1"
                          style={{ color: colors.text.primary }}
                        >
                          {contact.label}:
                        </div>
                        {contact.type === "phone" ||
                        contact.type === "whatsapp" ? (
                          <a
                            href={`tel:${contact.value}`}
                            className="text-sm transition-colors duration-200"
                            style={{ color: colors.text.accent }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = colors.text.primary;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = colors.text.accent;
                            }}
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <a
                            href={`mailto:${contact.value}`}
                            className="text-sm transition-colors duration-200"
                            style={{ color: colors.text.accent }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = colors.text.primary;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = colors.text.accent;
                            }}
                          >
                            {contact.value}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location Information */}
          <div className="space-y-8">
            {/* Address */}
            <div
              className="p-6 rounded-xl border"
              style={{
                backgroundColor: colors.card.backgroundElevated,
                borderColor: colors.card.border,
              }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <MapPin size={24} style={{ color: colors.icon.accent }} />
                <h3
                  className="text-xl font-bold"
                  style={{ color: colors.text.primary }}
                >
                  Our Location
                </h3>
              </div>

              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: colors.text.secondary }}
              >
                {locationDetails.address}
              </p>

              <div
                className="text-xs font-medium"
                style={{ color: colors.text.accent }}
              >
                Coordinates: {locationDetails.coordinates}
              </div>
            </div>

            {/* Nearby Landmarks */}
            <div
              className="p-6 rounded-xl border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <h4
                className="font-bold mb-4"
                style={{ color: colors.text.primary }}
              >
                Nearby Landmarks
              </h4>
              <ul className="space-y-2">
                {locationDetails.nearbyLandmarks.map((landmark, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: colors.status.success }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {landmark}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Transportation */}
            <div
              className="p-6 rounded-xl border"
              style={{
                backgroundColor: colors.card.background,
                borderColor: colors.card.border,
              }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <Car size={24} style={{ color: colors.icon.accent }} />
                <h4
                  className="font-bold"
                  style={{ color: colors.text.primary }}
                >
                  Transportation
                </h4>
              </div>
              <ul className="space-y-2">
                {locationDetails.transportation.map((transport, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: colors.status.info }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      {transport}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Office Hours */}
            <div
              className="p-6 rounded-xl border"
              style={{
                backgroundColor: colors.status.infoBg,
                borderColor: colors.status.infoBorder,
              }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <Clock size={24} style={{ color: colors.status.info }} />
                <h4
                  className="font-bold"
                  style={{ color: colors.status.infoText }}
                >
                  Office Hours
                </h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: colors.status.infoText }}>
                    Monday - Friday:
                  </span>
                  <span style={{ color: colors.status.infoText }}>
                    7:30 AM - 5:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: colors.status.infoText }}>
                    Saturday:
                  </span>
                  <span style={{ color: colors.status.infoText }}>
                    8:00 AM - 2:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: colors.status.infoText }}>Sunday:</span>
                  <span style={{ color: colors.status.infoText }}>Closed</span>
                </div>
                <div
                  className="pt-2 border-t"
                  style={{ borderColor: colors.status.infoBorder }}
                >
                  <span style={{ color: colors.status.infoText }}>
                    Emergency contacts available 24/7
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

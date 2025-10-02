// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Chatbot } from "./components/chatbot/Chatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Basic metadata
  title: {
    default:
      "Christ the King Anglo-Saxon Boarding College | Excellence in Education",
    template: "%s | Christ the King Anglo-Saxon Boarding College",
  },
  description:
    "Christ the King Anglo-Saxon Boarding College - Premier boarding secondary school in Nigeria offering quality education, character development, and spiritual growth. 98% WAEC pass rate, 100% university placement. Admissions open for 2025/2026 session.",

  // Keywords for SEO
  keywords: [
    "boarding school Nigeria",
    "secondary school Lagos",
    "Christ the King Anglo-Saxon",
    "boarding college Nigeria",
    "private secondary school",
    "WAEC preparation",
    "university admission Nigeria",
    "boarding school Ogun State",
    "quality education Nigeria",
    "Christian boarding school",
    "academic excellence Nigeria",
    "Lagos boarding school",
    "Anglo-Saxon college",
    "secondary education Nigeria",
    "boarding facilities Nigeria",
  ],

  // Author and generator
  authors: [
    {
      name: "Christ the King Anglo-Saxon Boarding College",
      url: "https://www.ctkanglosaxon.edu.ng",
    },
  ],
  creator: "Christ the King Anglo-Saxon Boarding College",
  publisher: "Christ the King Anglo-Saxon Boarding College",

  // Language and region
  metadataBase: new URL("https://www.ctkanglosaxon.edu.ng"),
  alternates: {
    canonical: "/",
    languages: {
      "en-NG": "/",
      en: "/en",
    },
  },

  // Open Graph metadata for social sharing
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://www.ctkanglosaxon.edu.ng",
    siteName: "Christ the King Anglo-Saxon Boarding College",
    title:
      "Christ the King Anglo-Saxon Boarding College | Excellence in Education",
    description:
      "Premier boarding secondary school in Nigeria with 98% WAEC pass rate and 100% university placement. Quality education, character development, and spiritual growth since 2008.",
    images: [
      {
        url: "/og-image.jpg", // You'll need to add this image
        width: 1200,
        height: 630,
        alt: "Christ the King Anglo-Saxon Boarding College Campus",
        type: "image/jpeg",
      },
      {
        url: "/og-image-square.jpg", // Square version for some platforms
        width: 1200,
        height: 1200,
        alt: "Christ the King Anglo-Saxon Boarding College Logo",
        type: "image/jpeg",
      },
    ],
  },

  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    site: "@ctkanglosaxon", // Add your Twitter handle
    creator: "@ctkanglosaxon",
    title:
      "Christ the King Anglo-Saxon Boarding College | Excellence in Education",
    description:
      "Premier boarding secondary school in Nigeria with 98% WAEC pass rate and 100% university placement. Admissions open for 2025/2026 session.",
    images: ["/twitter-image.jpg"], // You'll need to add this image
  },

  // Additional metadata
  category: "Education",
  classification: "Education, Secondary School, Boarding School",

  // Robots and indexing
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Icons and favicons
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#3b82f6" },
    ],
  },

  // App-specific metadata
  applicationName: "CTK Anglo-Saxon College",
  appleWebApp: {
    capable: true,
    title: "CTK Anglo-Saxon",
    statusBarStyle: "default",
  },

  // Verification codes (add these when you have them)
  verification: {
    google: "your-google-verification-code", // Replace with actual code
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
    // other: "your-other-verification-code"
  },

  // Additional structured data
  other: {
    "geo.region": "NG-OG",
    "geo.placename": "Ogun State, Nigeria",
    "geo.position": "6.6440;3.3715",
    ICBM: "6.6440, 3.3715",
    "business:contact_data:street_address":
      "KM 15, Lagos-Ibadan Expressway, Magboro",
    "business:contact_data:locality": "Ogun State",
    "business:contact_data:region": "Nigeria",
    "business:contact_data:postal_code": "110001",
    "business:contact_data:country_name": "Nigeria",
    "business:contact_data:email": "info@ctkanglosaxon.edu.ng",
    "business:contact_data:phone_number": "+234-801-234-5678",
    "business:contact_data:website": "https://www.ctkanglosaxon.edu.ng",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Additional meta tags that can't be set via Metadata API */}
        <meta name="theme-color" content="#3b82f6" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* Educational institution specific meta tags */}
        <meta
          name="institution"
          content="Christ the King Anglo-Saxon Boarding College"
        />
        <meta name="institution-type" content="Secondary School" />
        <meta name="school-type" content="Boarding School" />
        <meta name="education-level" content="Secondary" />
        <meta
          name="curriculum"
          content="Nigerian Secondary School Curriculum"
        />

        {/* Contact information */}
        <meta name="contact:phone_number" content="+234-801-234-5678" />
        <meta name="contact:email" content="info@ctkanglosaxon.edu.ng" />
        <meta
          name="contact:address"
          content="KM 15, Lagos-Ibadan Expressway, Magboro, Ogun State, Nigeria"
        />

        {/* Academic year information */}
        <meta name="academic-year" content="2024/2025" />
        <meta name="admission-status" content="Open" />
        <meta name="next-session" content="2025/2026" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Christ the King Anglo-Saxon Boarding College",
              alternateName: "CTK Anglo-Saxon Boarding College",
              url: "https://www.ctkanglosaxon.edu.ng",
              logo: "https://www.ctkanglosaxon.edu.ng/logo.png",
              image: "https://www.ctkanglosaxon.edu.ng/og-image.jpg",
              description:
                "Premier boarding secondary school in Nigeria offering quality education, character development, and spiritual growth since 2008.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "KM 15, Lagos-Ibadan Expressway, Magboro",
                addressLocality: "Ogun State",
                addressCountry: "Nigeria",
                postalCode: "110001",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "6.6440",
                longitude: "3.3715",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+234-801-234-5678",
                email: "info@ctkanglosaxon.edu.ng",
                contactType: "Admissions",
              },
              founder: {
                "@type": "Person",
                name: "Boh Chong Sam francis Cho",
              },
              foundingDate: "2008",
              numberOfStudents: 500,
              slogan: "Excellence in Education",
              sameAs: [
                "https://www.facebook.com/ctkanglosaxon",
                "https://www.twitter.com/ctkanglosaxon",
                "https://www.instagram.com/ctkanglosaxon",
                "https://www.linkedin.com/school/ctk-anglo-saxon",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider defaultTheme="light" storageKey="ctk-anglo-saxon-theme">
          <Header />
          {children}
          <Footer />
          <Chatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}

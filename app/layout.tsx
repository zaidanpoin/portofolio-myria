import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://myria-masayu.vercel.app";

export const metadata: Metadata = {
  title: "Myria Masayu Setyaningtyas, S.A.P. | Administrative & HR Specialist",
  description:
    "Portfolio profesional Myria Masayu Setyaningtyas, S.A.P. – Lulusan Cumlaude Administrasi Publik UNAS. Berpengalaman di Kementerian Dalam Negeri & Kementerian PU. Spesialis Administrative Staff, HR Staff, Data & Document Management.",
  keywords: [
    "Myria Masayu Setyaningtyas",
    "Administrative Staff",
    "HR Staff",
    "Human Resources",
    "Data Management",
    "Document Management",
    "Public Administration",
    "Office Administration",
    "Administrasi Publik",
    "Portfolio",
    "Kementerian Dalam Negeri",
    "Kementerian Pekerjaan Umum",
  ],
  authors: [{ name: "Myria Masayu Setyaningtyas" }],
  creator: "Myria Masayu Setyaningtyas",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Myria Masayu Setyaningtyas Portfolio",
    title: "Myria Masayu Setyaningtyas, S.A.P. | Administrative & HR Specialist",
    description:
      "Portfolio profesional Myria Masayu Setyaningtyas – Lulusan Cumlaude Administrasi Publik, berpengalaman di instansi pemerintahan dan pengelolaan administrasi.",
    images: [
      {
        url: "/images/myria-utama.jpeg",
        width: 1200,
        height: 630,
        alt: "Myria Masayu Setyaningtyas - Administrative & HR Specialist",
      },
    ],
    firstName: "Myria",
    lastName: "Masayu Setyaningtyas",
    username: "myria.masayu",
    gender: "female",
  },
  twitter: {
    card: "summary_large_image",
    title: "Myria Masayu Setyaningtyas, S.A.P. | Administrative & HR Specialist",
    description:
      "Portfolio profesional Myria Masayu Setyaningtyas – Lulusan Cumlaude Administrasi Publik.",
    images: ["/images/myria-utama.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Myria Masayu Setyaningtyas",
  honorificSuffix: "S.A.P.",
  jobTitle: "Administrative & HR Specialist",
  description:
    "Lulusan Cumlaude Sarjana Administrasi Publik Universitas Nasional. Berpengalaman di Kementerian Dalam Negeri dan Kementerian Pekerjaan Umum.",
  url: siteUrl,
  image: `${siteUrl}/images/myria-utama.jpeg`,
  email: "myria.masayu@gmail.com",
  sameAs: ["https://www.instagram.com/myria.masayu"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Nasional",
  },
  knowsAbout: [
    "Administrative Staff",
    "Human Resources",
    "Document Management",
    "Data Administration",
    "Public Administration",
    "SOP Development",
    "Business Process",
    "Social Media Management",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Data Governance Specialist",
      credentialCategory: "Certificate",
      recognizedBy: { "@type": "Organization", name: "Rakamin" },
      dateCreated: "2025",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Maganghub Kemnaker Batch 2",
      credentialCategory: "Certificate",
      dateCreated: "2025",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${roboto.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { lora } from "./fonts";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AccessibilityToolbar from "@/components/AccessibilityToolbar";
import SchemaHospital from "@/components/SchemaHospital";
import { fetchHospitalOverview } from "@/lib/api";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://spitalulmunicipalorsova.ro"
  ),
  title: {
    default: "Spitalul Municipal Orșova | Județul Mehedinți",
    template: "%s | Spitalul Municipal Orșova",
  },
  description:
    "Portalul oficial al Spitalului Municipal Orșova (Mehedinți). Asistență medicală de spitalizare continuă și de zi, ambulatoriu de specialitate, Compartiment Primiri Urgențe (CPU) 24/7, analize de laborator și radiologie.",
  keywords: [
    "Spitalul Municipal Orsova",
    "spital orsova",
    "urgente orsova",
    "CPU spital orsova",
    "medici orsova",
    "analize laborator orsova",
    "ambulatoriu orsova",
    "spital mehedinti",
    "garzi medici orsova",
    "concursuri spital orsova",
  ],
  authors: [{ name: "Spitalul Municipal Orșova" }],
  creator: "Spitalul Municipal Orșova",
  publisher: "Spitalul Municipal Orșova",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Spitalul Municipal Orșova | Sănătate și Îngrijire Medicală de Excelență",
    description:
      "Asistență medicală spitalicească, Compartiment Primiri Urgențe (CPU 24/7), ambulatoriu de specialitate și servicii medicale complete pentru județele Mehedinți și Caraș-Severin.",
    url: "https://spitalulmunicipalorsova.ro",
    siteName: "Spitalul Municipal Orșova",
    locale: "ro_RO",
    type: "website",
    images: [
      {
        url: "/images/hero-spital-orsova.jpg",
        width: 1200,
        height: 675,
        alt: "Fațada modernizată a Spitalului Municipal Orșova",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spitalul Municipal Orșova",
    description:
      "Asistență medicală spitalicească și Compartiment Primiri Urgențe (CPU 24/7) la Orșova, județul Mehedinți.",
    images: ["/images/hero-spital-orsova.jpg"],
  },
  icons: {
    icon: "/images/sigla-spital.png",
    apple: "/images/sigla-spital.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const overview = await fetchHospitalOverview();

  return (
    <html lang="ro" className={`${lora.variable} scroll-smooth antialiased`}>
      <head>
        <SchemaHospital
          profile={overview.profile}
          departments={overview.departments}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-800">
        <Header
          profile={overview.profile}
          totalDocuments={overview.documents_facets.total_documents}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer
          profile={overview.profile}
          patientLinks={overview.institutional_links.footer_patients}
          partnerLinks={overview.institutional_links.footer_partners}
        />
        <AccessibilityToolbar />
      </body>
    </html>
  );
}

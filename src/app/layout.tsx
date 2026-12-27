import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

const SITE_URL = "https://finako.me";
const SITE_TITLE = "Finako — Studio AI Enterprise & Sistem Operasional";
const SITE_DESCRIPTION =
  "Studio rekayasa sistem AI enterprise dan SaaS operasional: RFP Architect, AccountPilot, DeckArchitect, AI Gateway siap UU PDP, serta Sarapan Kilat POS.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Finako",
    "AI Enterprise",
    "Enterprise AI Gateway",
    "UU PDP",
    "RFP Architect",
    "AccountPilot",
    "DeckArchitect",
    "DuckDB",
    "Sarapan Kilat POS",
    "Multi-Agent AI",
    "SaaS Indonesia",
  ],
  authors: [{ name: "Finako", url: SITE_URL }],
  creator: "Finako",
  publisher: "Finako",
  manifest: "/manifest.webmanifest",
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
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Finako",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f0f" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Finako",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-192.png`,
      description: SITE_DESCRIPTION,
      sameAs: [
        "https://linkedin.com/company/finako-ai",
        "https://github.com/KillerGenX",
      ],
      founder: {
        "@type": "Person",
        name: "Teguh Prasetyo",
        sameAs: ["https://www.linkedin.com/in/teguhpraasetyo"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Finako",
      inLanguage: ["id-ID", "en-US"],
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "ItemList",
      name: "Finako Systems",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "Enterprise AI Gateway",
            applicationCategory: "SecurityApplication",
            operatingSystem: "Web",
            url: "https://gateway.finako.me",
            description:
              "OpenAI-compatible AI proxy with Indonesian UU PDP (Law No. 27/2022) 7-entity PII firewall, smart routing, failover, and Rupiah FinOps.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "RFP Architect",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://rfp.finako.me",
            description:
              "Multi-document RFP/KAK/TOR shredder with Hybrid RAG, strategy discussion, BoQ margin guardrails, and PPTX/PDF/XLSX export.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareApplication",
            name: "AccountPilot",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://account.finako.me",
            description:
              "LangGraph multi-agent account planner with KYC, MEDDPICC scoring, self-critique Red-Team loop, and deal builder.",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareApplication",
            name: "DeckArchitect",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://deck.finako.me",
            description:
              "Universal data-to-presentation engine using DuckDB SQL analytics, 17 consulting layouts, and corporate PPTX Master DNA clone.",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "SoftwareApplication",
            name: "Sarapan Kilat POS",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://sarapan-kilat-pos.vercel.app",
            description:
              "Mobile-first multi-branch consignment POS and Owner BI platform serving 4 branches and 120+ consignors.",
          },
        },
      ],
    },
  ],
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('finako-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

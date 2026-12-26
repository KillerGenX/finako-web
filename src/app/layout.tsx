import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finako — Studio AI Enterprise & Sistem Operasional",
  description:
    "Finako membangun sistem AI multi-agen yang terukur, firewall privasi UU PDP, analitik DuckDB tanpa halusinasi, dan aplikasi SaaS operasional siap produksi.",
  openGraph: {
    title: "Finako — Studio AI Enterprise & Sistem Operasional",
    description:
      "Empat aplikasi Enterprise AI saling terhubung di atas 1 Supabase Cloud + Sarapan Kilat POS produksi (4 cabang, 120+ penitip).",
    type: "website",
    locale: "id_ID",
    url: "https://finako.me",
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
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

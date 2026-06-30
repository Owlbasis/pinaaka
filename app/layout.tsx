import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Turn your AI-built prototype into a launch-ready product. Charcoal Labs checks auth, payments, database, APIs, LLM costs, observability, deployment, and production risks before launch.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.charcoallabs.com"),
  title: "AI App Launch Checklist & Production Readiness Audit | Charcoal Labs",
  description,
  keywords: [
    "AI app production readiness",
    "AI app launch checklist",
    "vibe coded app production ready",
    "Cursor app launch checklist",
    "Lovable app production ready",
    "Bolt app production ready",
    "AI SaaS launch checklist",
    "AI app security checklist",
    "Stripe webhook checklist",
    "Supabase RLS checklist",
    "LLM cost control for SaaS",
    "AI app audit",
    "SaaS production readiness checklist",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "AI App Launch Checklist & Production Readiness Audit | Charcoal Labs",
    description,
    url: "https://www.charcoallabs.com",
    siteName: "Charcoal Labs",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Charcoal Labs logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI App Launch Checklist & Production Readiness Audit | Charcoal Labs",
    description,
    images: ["/logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Charcoal Labs",
  url: "https://www.charcoallabs.com",
  logo: "https://www.charcoallabs.com/logo.png",
  description,
  email: "hello@charcoallabs.com",
  areaServed: "Worldwide",
  sameAs: [
    "https://www.linkedin.com/in/charcoal-labs-a085663a1/",
    "https://x.com/CharcoalLabs",
  ],
  serviceType: [
    "AI app launch checklist",
    "Production readiness audit",
    "AI app rescue sprint",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "uq73y3wiys");
            `,
          }}
        />
      </head>
      <body className={`${sora.variable} ${jetBrainsMono.variable} antialiased`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

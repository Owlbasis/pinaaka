import { pageMetadata, siteUrl } from "./site";
import Home from "@/components/Home";

export const metadata = pageMetadata(
  "MVP Development & Business Process Automation | Charcoal Labs",
  "Charcoal Labs builds startup MVPs and replaces manual business workflows with custom software. Get help scoping, building, launching, and handing over your project.",
  "/",
);

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Charcoal Labs",
  url: `${siteUrl}/`,
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <Home />
    </>
  );
}

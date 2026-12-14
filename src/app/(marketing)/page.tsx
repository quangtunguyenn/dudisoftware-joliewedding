import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Portfolio } from "@/components/sections/portfolio";
import { Concept } from "@/components/sections/concept";
import { About } from "@/components/sections/about";
import { Ecosystem } from "@/components/sections/ecosystem";
import { Couples } from "@/components/sections/couples";
import { Marquee } from "@/components/ui/marquee";
import { marquee } from "@/config/content";
import { Contact } from "@/components/sections/contact";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Jolie Wedding Studio",
  description: "Chụp ảnh cưới, váy cưới, makeup và quay phim cưới tại Bảo Lộc.",
  telephone: "+84975392393",
  email: "aocuoijolie393@gmail.com",
  address: { "@type": "PostalAddress", streetAddress: "803 Trần Phú", addressLocality: "Bảo Lộc", addressRegion: "Lâm Đồng", addressCountry: "VN" },
  geo: { "@type": "GeoCoordinates", latitude: 11.543669, longitude: 107.804787 },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Marquee items={marquee} />
      <Services />
      <Process />
      <Portfolio />
      <Concept />
      <About />
      <Couples />
      <Ecosystem />
      <Contact />
    </>
  );
}

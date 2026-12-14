import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro, Cinzel } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const brand = Cinzel({ variable: "--font-brand", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const sans = Be_Vietnam_Pro({
  variable: "--font-bevn",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Jolie Wedding Studio | Ảnh cưới & váy cưới tại Bảo Lộc", template: "%s | Jolie Wedding Studio" },
  description: siteConfig.description,
  openGraph: { title: "Jolie Wedding Studio", description: siteConfig.description, locale: "vi_VN", type: "website" },
};
// viewportFit "cover": trang phủ cả vùng thanh trạng thái iPhone; các phần tử cố định tự chừa vùng an toàn bằng env(safe-area-inset-*).
export const viewport: Viewport = { themeColor: "#faf7f2", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${serif.variable} ${sans.variable} ${brand.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}

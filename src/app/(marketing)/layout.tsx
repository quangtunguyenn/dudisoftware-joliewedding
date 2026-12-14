import { Header } from "@/components/layout/header";
import { Intro } from "@/components/layout/intro";
import { ZaloButton } from "@/components/layout/zalo-button";
import { MagneticInit } from "@/components/ui/magnetic-init";
import { Footer } from "@/components/layout/footer";
import { MobileBar } from "@/components/layout/mobile-bar";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Intro />
      <Header />
      <main>{children}</main>
      <Footer />
      <MagneticInit />
      <ZaloButton />
      <MobileBar />
    </>
  );
}

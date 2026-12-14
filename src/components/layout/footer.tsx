import { address, contact, nav } from "@/config/content";
import { Wordmark } from "@/components/ui/wordmark";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-[#211a16] text-cream/85">
      <div className="mx-auto grid max-w-[1300px] gap-14 px-6 py-20 md:grid-cols-[1fr_1.35fr] md:gap-20 md:px-10">
        <Reveal className="flex flex-col gap-8">
          <Wordmark size="md" className="self-start" />
          <p className="max-w-sm font-display text-2xl italic leading-snug text-cream">Lưu giữ khoảnh khắc yêu thương theo cách tinh tế nhất.</p>
          <address className="space-y-1 text-[15px] not-italic">
            <p>{address}</p>
            <p>Email: <a className="text-cream hover:text-gold" href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p>Điện thoại / Zalo: <a className="text-cream hover:text-gold" href={`tel:${siteConfig.zaloPhone}`}>{contact.phone}</a></p>
          </address>
          <div className="flex gap-3">
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook Jolie Wedding Studio" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-all duration-300 hover:-translate-y-1 hover:border-[#1877F2] hover:bg-[#1877F2]">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.200-.1-2.300-.1-2.300 0-3.900 1.400-3.900 4v2.200H8v3h2.400V21h3.100z" /></svg>
            </a>
            <a href={contact.messenger} target="_blank" rel="noopener noreferrer" aria-label="Messenger Jolie Wedding Studio" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-br hover:from-[#00B2FF] hover:to-[#A033FF]">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M12 2C6.500 2 2 6.200 2 11.400c0 2.900 1.400 5.500 3.600 7.200V22l3.300-1.800c1 .3 2 .4 3.100.4 5.500 0 10-4.200 10-9.400S17.500 2 12 2zm1 12.600-2.500-2.700-4.900 2.700 5.400-5.700 2.600 2.700 4.800-2.700-5.400 5.700z" /></svg>
            </a>
          </div>
          <nav aria-label="Liên kết nhanh" className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[13px]">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-gold">{n.label}</a>)}
          </nav>
        </Reveal>

        <div>
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden border border-cream/20 md:aspect-auto md:h-[calc(100%-2.5rem)] md:min-h-[360px]">
            <iframe
              title="Bản đồ Jolie Wedding Studio – 803 Trần Phú, Bảo Lộc"
              src={contact.mapEmbed}
              referrerPolicy="no-referrer-when-downgrade" style={{ width: "100%", minWidth: "100%", height: "100%" }}
              className="pointer-events-none absolute inset-0 h-full w-full border-0 [filter:saturate(.8)_sepia(.12)] md:pointer-events-auto"
            />
          </Reveal>
          <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.22em] text-gold underline-offset-8 hover:underline">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 21s-7-6.2-7-11.2A7 7 0 0 1 19 9.800C19 14.800 12 21 12 21z" /><circle cx="12" cy="9.800" r="2.500" /></svg>
            Mở bản đồ
          </a>
        </div>
      </div>
      <p className="py-6 text-center text-[12px] text-cream/65">© Jolie Wedding Studio</p>
    </footer>
  );
}

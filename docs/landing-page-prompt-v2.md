REVISION BRIEF: JOLIE WEDDING LANDING PAGE (v2)

CONTEXT
The Next.js landing page for "Jolie Wedding" (Áo cưới Jolie, 803 Trần Phú, Bảo Lộc, Lâm Đồng) already exists: cream/beige/brown palette, Cormorant Garamond + Be Vietnam Pro, typographic gold wordmark, GSAP animations. This revision sharpens the content, adds real client work, and raises the motion quality. The page is a pitch sent to prospective clients: calm, editorial, premium. Motion must guide attention to photos and calls to action, never compete with them.

1) CONTENT CLEAN-UP (remove, do not hide)
- There is exactly ONE location: "803 Trần Phú, Bảo Lộc, Lâm Đồng". Remove every other address and the whole "Hệ sinh thái Jolie / Jolie Baby / Jolie Family" content (data, UI, copy, JSON-LD).
- Remove all placeholder or invented claims: fake statistics ("500+ cặp đôi", "8 năm"), fake testimonials and fake couple names, "Ảnh minh hoạ" labels, "Bạn đang xem" tags, filler subtitles. Every remaining sentence must be true, specific and short. Prefer fewer, better words. Never invent prices, numbers or awards.
- Navigation (6 items max): Dịch vụ, Bộ sưu tập, Concept mới, Cặp đôi, Liên hệ + CTA "Đặt lịch tư vấn".

2) REAL PHOTOGRAPHY
- Use the provided folders in /public: Hau&Sa (red "Song Hỷ" concept), Quang&Linh (vintage car), Thang&Trang (golden light), Thanh&Bich (dark golden studio), NewSeasonConcept ("Celestial Touch", forest, white). Skip poster/collage images and duplicates. Encode file paths safely (folder names contain "&").
- "Cặp đôi Jolie" section: a named album per couple (Hậu & Sa, Quang & Linh, Thắng & Trang, Thanh & Bích). Selecting a couple cross-fades their album with a slow Ken Burns drift; show the couple's name, the concept in one short line, and a CTA "Chụp concept này". No invented quotes.
- "Concept mới" section: Celestial Touch as a pinned horizontal scroll gallery on desktop (scrub-driven, images with inner parallax, a progress line), a native snap carousel on mobile.

3) MOTION DESIGN (cinematic but focused)
- One idea per section, one motion language: slow ease-out (power3/expo), 0.8-1.4s, small distances. No bouncing, no spinning, no simultaneous competing animations.
- Headings: word-by-word masked slide-up with stagger. Paragraphs: fade-up. Hairlines draw in.
- Images: clip-path wipe + settle scale on entry; inner parallax on scroll; hover = slow zoom with a gold offset frame.
- Hero: keep the mouse-driven right-to-left gallery; add depth (per-image parallax speed), gentle velocity skew, and a soft entrance stagger after the intro curtain.
- Buttons: subtle magnetic pull on desktop pointers only; underline-draw on text links.
- Services: image clip-transition + number swap synced to the active row.
- Sticky header condenses on scroll; scroll-progress hairline stays.
- Accessibility and performance: honor prefers-reduced-motion (static fallback, content fully visible), animate only transform/opacity/clip-path, use will-change sparingly, lazy-load below-the-fold images, keep mobile at 60fps.

4) FLOATING ZALO BUTTON
- Full, recognizable Zalo mark: a 56-60px rounded blue (#0068FF) tile whose artwork fills the whole tile (white speech-bubble with the blue "Zalo" wordmark), no tiny glyph floating in a circle. Soft pulse ring, hover tooltip "Chat Zalo với Jolie", opens https://zalo.me/0975392393 in a new tab. Sits bottom-right, above the mobile action bar.

5) FOOTER WITH MAP
- New footer, dark (#2B221C): wordmark, one-line brand statement, the single address, phone/Zalo 0975 392 393, links to Facebook and Messenger, quick navigation, and an embedded map (Bing Maps embed centered on 11.543669, 107.804787, zoom 16, with a pushpin) in a framed container with a "Mở bản đồ" link to the full map. Lazy-load the iframe, give it a title for screen readers, and desaturate it slightly to match the palette.
- Copyright line: "© Jolie Wedding". Do not call new Date() in server-rendered static components (cacheComponents is on).

6) COPY STANDARD
Vietnamese, warm, polished, concise ("bạn", "cô dâu chú rể", "cặp đôi"). Correct diacritics everywhere. No slang, no exaggeration, no filler.

7) DONE WHEN
`npm run build` and ESLint pass, the page has no horizontal scroll from 360px to 1920px, every image path loads, and a short list of remaining placeholders (logo file, real phone/email, hours, prices, couple quotes if ever added) is reported.

ROLE
You are a senior creative front-end developer and luxury-brand art director. Build a single-page, Vietnamese-language landing page for "JOLIE WEDDING", a premium wedding photography and bridal studio at 803 Trần Phú, Blao, Bảo Lộc, Lâm Đồng, Vietnam. The page will be sent directly to prospective clients as a pitch, so it must feel like a high-end editorial wedding magazine: calm, romantic, expensive, effortless. Restraint is the luxury: big photography, generous whitespace, refined motion. No gimmicks, no clutter.

TECH STACK
- Next.js App Router + TypeScript + Tailwind CSS (already scaffolded). Page in src/app/(marketing)/page.tsx; sections as components in src/components/sections/*.
- Animation: GSAP + ScrollTrigger (or Framer Motion). Smooth scroll with Lenis. Honor prefers-reduced-motion (turn off parallax, marquee and cursor effects; keep simple fades).
- next/font for fonts, next/image for every image (responsive `sizes`, blur placeholder, lazy-load everything except the first 3 hero images). Target Lighthouse mobile performance >= 90.
- All copy and image lists live in a typed file src/config/content.ts so they can be edited without touching components.
- Note: next.config enables cacheComponents, so never call new Date() / Math.random() during server render of static components.
- Use /public/images/* placeholders (good-quality royalty-free wedding photos or neutral gradients with a clear TODO) so the page looks complete before real photos arrive.

REFERENCE
Follow the structure and mood of the "Amore Events" template: warm cream editorial layout, thin 1px hairlines, small uppercase outlined buttons, portrait photos in offset overlapping frames, alternating beige section, dark footer/contact block. Section order: Hero > Services > Portfolio > About > Testimonials > Contact/Footer.

BRAND IDENTITY (no logo file -> typographic wordmark)
- Build the logo from type only: "JOLIE" in a large, high-contrast serif, uppercase, letter-spacing ~0.28em, in champagne gold; "WEDDING" beneath it, much smaller, uppercase, letter-spacing ~0.5em, with a thin gold hairline. Reuse this wordmark in the navbar, hero, footer, and favicon (gold "J" monogram). It must be unmistakable at first glance, so place a soft scrim behind it whenever it sits on photos.
- Footer shows the family "Hệ sinh thái Jolie": Jolie Baby, Jolie Wedding, Jolie Family, each with its address (Jolie Wedding: 803 Trần Phú, Blao, Bảo Lộc, Lâm Đồng; Jolie Baby and Jolie Family: M10, đường D3, KDC Bảo Lộc Capital, Lộc Sơn, Bảo Lộc).

COLOR (CSS variables / Tailwind theme tokens)
- Cream background #FAF7F2; beige section #EDE4D8; hairlines #D9CCBB
- Deep brown text #3A2E26 (body at 80% opacity); footer/contact background #2B221C
- Brown for buttons and accents #8B6F5A (hover: #3A2E26)
- Champagne gold #B8863B (taken from the brand wordmark), used ONLY for the wordmark, tiny details (numbers, hairlines, icons) and focus states; never for large fills.
- No pure black or pure white, no saturated colors.

TYPOGRAPHY (must render full Vietnamese diacritics correctly; test "Dịch vụ, Bộ sưu tập, Khoảnh khắc, Trọn vẹn, Cảm nhận, Ưu đãi" at every size and weight, and make sure no tone mark is clipped by line-height or overflow)
- Headings and wordmark: "Cormorant Garamond" (400/500/600 + italic), subsets latin + vietnamese. Fallback "Playfair Display", then "Lora". Sizes clamp(2.75rem, 6vw, 7.5rem), line-height 1.1 (never below 1.05, to protect diacritics), tracking -0.01em. Use italic for emotional keywords (e.g. "khoảnh khắc", "mãi mãi").
- Body/UI: "Be Vietnam Pro" (300/400/500), 16-18px, line-height 1.75.
- Eyebrows and buttons: Be Vietnam Pro 500, uppercase, 11-12px, tracking 0.22em.
- No script or handwriting fonts for Vietnamese text.

GLOBAL EXPERIENCE
- Intro (~1.6s): cream curtain, the wordmark fades in while its letter-spacing eases, curtain lifts to reveal the hero. Skippable and shown once per session.
- Scroll reveals everywhere: headings slide up line by line inside a mask; paragraphs fade up with 60ms stagger; hairlines draw left to right; images reveal with a clip-path (bottom to top) plus a slow scale 1.12 -> 1.
- Image hover: gentle 1.04 zoom and a gold 1px frame offset by 12px (echoing the template's overlapping frames).
- Desktop only: a soft circular cursor that grows and shows "Xem" over images.
- Subtle paper/grain overlay at 3% opacity. Thin gold scroll-progress line at the top.
- Sticky navbar: transparent over the hero, turns cream with backdrop blur after 80px. Links: Trang chủ, Dịch vụ, Bộ sưu tập, Về chúng tôi, Cảm nhận, Liên hệ. Right: outlined button "Đặt lịch tư vấn". Mobile: full-screen cream menu with large serif links.
- Smooth anchor scrolling; active link highlighting.

SECTION 1: HERO (mouse-driven horizontal gallery) *** KEY FEATURE
- 100svh. A single horizontal strip of 10-14 tall portrait photos (mix of 3:4 and 4:5, staggered vertical offsets for editorial rhythm, 24-40px gaps), wider than the viewport.
- The strip moves RIGHT -> LEFT following the mouse: map cursor X (0-100% of viewport) to the strip's translateX with lerp smoothing (~0.07, requestAnimationFrame). Moving the mouse right pulls photos leftward. Add depth: each image has its own speed factor (0.9-1.15) and a tiny velocity-based skew/rotate (max +/-1.5deg).
- When the mouse is idle, and on first load, the strip drifts right -> left slowly by itself (~25px/s, seamless loop).
- Touch devices: horizontal swipe/drag with inertia; auto-drift resumes when untouched.
- Centered over the strip: the huge wordmark JOLIE (~14vw, gold) with WEDDING beneath, and the tagline "Lưu giữ khoảnh khắc yêu thương theo cách tinh tế nhất." Two buttons: primary "Nhận tư vấn miễn phí" (brown fill), ghost "Xem bộ sưu tập".
- Bottom-left: "Cuộn để khám phá" with an animated line. Bottom-right: counter "01 / 12" that follows the image nearest the center.

SECTION 2: SERVICES ("Dịch vụ") *** MUST BE IMPRESSIVE AND CRYSTAL CLEAR
Goal: within 5 seconds a visitor knows exactly what Jolie offers.
- Header: eyebrow "DỊCH VỤ", H2 "Mọi điều cho ngày trọn vẹn của bạn", one-line subtitle: "Từ bộ ảnh cưới đến ngày hôn lễ, Jolie đồng hành cùng bạn ở từng chi tiết."
- Desktop layout: two columns like the template. Left: a tall portrait image frame (offset overlapping frames) that cross-fades / clip-transitions to the photo of the service currently hovered or active. Right: a numbered service list (01-06) as large serif rows with hairline dividers. Hovering or focusing a row expands it (accordion) to reveal a 2-line description, 3 short bullet highlights, and a text link "Tìm hiểu thêm ->", while the left image changes. The active row's number turns gold. Keyboard accessible.
- Mobile: stacked cards, each with its image on top, title, description and bullets, revealed on scroll.
- Services (editable copy; do not invent prices):
  01 Chụp ảnh cưới: studio và ngoại cảnh, concept riêng cho từng cặp đôi, hỗ trợ tạo dáng tự nhiên.
  02 Váy cưới và vest: bộ sưu tập đa dạng phong cách, chỉnh sửa vừa vặn theo số đo.
  03 Trang điểm cô dâu và làm tóc: lớp nền bền đẹp, đúng tinh thần từng bộ ảnh và ngày cưới.
  04 Phóng sự cưới: ghi lại trọn vẹn nghi lễ, tiệc cưới và những cảm xúc không lặp lại.
  05 Album và ảnh in cao cấp: thiết kế album tinh tế, in chất lượng cao, bảo quản lâu dài.
  06 Gói trọn gói: kết hợp các dịch vụ trên, tối ưu chi phí và tiết kiệm thời gian cho cô dâu chú rể.
- Under the list, a slim row "Hệ sinh thái Jolie": three small cards Jolie Baby (ảnh em bé), Jolie Wedding (ảnh cưới), Jolie Family (ảnh gia đình), the current one highlighted.
- Closing strip with a "Quy trình 4 bước" mini-timeline (Tư vấn > Chọn concept > Chụp và thực hiện > Nhận sản phẩm) drawn as a gold line that fills while scrolling, and a CTA "Nhận báo giá chi tiết".

SECTION 3: PORTFOLIO ("Bộ sưu tập")
- Beige background. H2 "Những khoảnh khắc đã được lưu giữ". A 3x2 masonry grid (like the template) of couples' photos with staggered clip-path reveals; hover shows the couple's name and location in small caps. Click opens a full-screen lightbox with keyboard arrows and swipe, cross-fade transitions. Below: outlined button "Xem toàn bộ bộ sưu tập".

SECTION 4: ABOUT ("Về chúng tôi")
- Overlapping portrait frame on the left (subtle parallax at a different speed from the text), text on the right. H2 "Câu chuyện của Jolie". Write 2 short paragraphs about caring for natural emotion, a professional team, and a calm experience. Add a count-up stats row with placeholder numbers clearly marked editable (e.g. "500+ cặp đôi", "8 năm kinh nghiệm", "100% hài lòng"). Button "Đọc cảm nhận".

SECTION 5: TESTIMONIALS ("Cảm nhận")
- H2 "Những lời yêu thương từ cặp đôi". Three quotes in a slider with fade transitions, dots, and swipe; show couple name and wedding month. Use clearly marked placeholder quotes; do not present them as real reviews until replaced.

SECTION 6: CONTACT + FOOTER (dark #2B221C)
- H2 "Cùng Jolie bắt đầu câu chuyện của bạn". Left: the three addresses, phone/Zalo, email, opening hours, social icons. Right: form with underline-only inputs: Họ và tên, Số điện thoại, Ngày cưới dự kiến, Dịch vụ quan tâm (select), Lời nhắn; outlined button "Gửi yêu cầu". Validate with zod, show friendly Vietnamese errors, success state "Cảm ơn bạn! Jolie sẽ liên hệ trong vòng 24 giờ." Submit through src/services/contact.ts (backend not ready: simulate success for now).
- Google Map link for 803 Trần Phú, Bảo Lộc. Footer: wordmark, ecosystem, copyright "© Jolie Wedding".

FLOATING ZALO BUTTON
- Fixed bottom-right (24px offset, 16px on mobile), 56px circle in Zalo blue (#0068FF) with the white Zalo logo (inline SVG, no external request), above all content (z-index high) but below modals.
- Soft pulsing ring every 3s, scale-up on hover, tooltip "Chat Zalo với Jolie". Opens https://zalo.me/<ZALO_PHONE> in a new tab (rel="noopener noreferrer"); read the number from env NEXT_PUBLIC_ZALO_PHONE and leave a TODO. Appears after 1.5s with a spring-in animation. aria-label "Chat Zalo".

CONVERSION AND PERSUASION TECHNIQUES (apply tastefully)
- One clear primary action repeated: "Nhận tư vấn miễn phí" in hero, services, about and contact; a sticky mobile bottom bar with "Gọi ngay" and "Chat Zalo".
- Social proof near CTAs (stats and testimonials), specificity over adjectives, outcome-focused copy ("ảnh tự nhiên, không gượng ép"), risk reducers under the form ("Tư vấn miễn phí, không ràng buộc", "Phản hồi trong 24 giờ"), gentle urgency without pressure ("Lịch chụp theo mùa cưới được sắp xếp theo thứ tự đăng ký").
- Copy tone: warm, polite, sophisticated Vietnamese ("bạn", "cô dâu chú rể", "cặp đôi"); correct grammar and diacritics, short sentences, no slang, no exaggerated claims.

QUALITY BAR
- Fully responsive (360px to 1920px), no layout shift, no horizontal scrollbar (the hero strip is clipped).
- Accessible: semantic landmarks, alt text in Vietnamese for every image, visible gold focus rings, color contrast >= 4.5:1 for text, keyboard-operable lightbox, accordion and slider.
- SEO: Vietnamese title/description, Open Graph image, LocalBusiness JSON-LD with the Bảo Lộc address, lang="vi".
- Code: clean components, no unused dependencies, content separated from presentation, `npm run build` and `eslint` pass.
- Deliver the complete working page, not a mockup, then list any placeholders (images, phone, Zalo number, stats, testimonials) that I must replace.

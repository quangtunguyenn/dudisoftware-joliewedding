export const siteConfig = {
  name: "Jolie Wedding Studio",
  description:
    "Jolie Wedding Studio – chụp ảnh cưới, váy cưới, trang điểm và phóng sự cưới tại Bảo Lộc, Lâm Đồng. Lưu giữ khoảnh khắc yêu thương theo cách tinh tế nhất.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  zaloPhone: process.env.NEXT_PUBLIC_ZALO_PHONE ?? "0975392393",
} as const;

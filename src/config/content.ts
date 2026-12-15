import { albums } from "./assets";

// Toàn bộ nội dung của landing page. Thay `src` bằng ảnh thật trong /public/images.
// Khi `src` để trống, trang hiển thị khung ảnh minh hoạ theo `tone`.

export type Tone = 0 | 1 | 2 | 3 | 4 | 5;
export interface Img { src?: string; alt: string; tone: Tone }

export const nav = [
  { label: "Dịch vụ", href: "#dich-vu" },
  { label: "Bộ sưu tập", href: "#bo-suu-tap" },
  { label: "Concept mới", href: "#concept-moi" },
  { label: "Cặp đôi", href: "#cap-doi" },
  { label: "Hệ sinh thái", href: "#he-sinh-thai" },
  { label: "Liên hệ", href: "#lien-he" },
];

export const heroImages: Img[] = [
  { src: "/images/photo-01.jpg", alt: "Cô dâu mặc váy satin với voan dài", tone: 0 }, { src: "/images/photo-21.jpg", alt: "Cặp đôi bên bàn tiệc giữa rừng thông", tone: 0 },
  { src: "/images/photo-03.jpg", alt: "Cặp đôi trong studio với váy xòe", tone: 0 }, { src: "/images/photo-24.jpg", alt: "Cô dâu bên chiếc xe cổ", tone: 0 },
  { src: "/images/photo-19.jpg", alt: "Cô dâu với voan dài giữa đồi cỏ", tone: 0 }, { src: "/images/photo-44.jpg", alt: "Cô dâu khoe nhẫn cưới", tone: 0 },
  { src: "/images/photo-11.jpg", alt: "Cô dâu và mạng che mặt bên xe cổ", tone: 0 }, { src: "/images/photo-27.jpg", alt: "Cặp đôi tựa vào nhau", tone: 0 },
  { src: "/images/photo-08.jpg", alt: "Cặp đôi bên hoa đỏ", tone: 0 }, { src: "/images/photo-34.jpg", alt: "Cô dâu giơ cao bó hoa", tone: 0 },
  { src: "/images/photo-12.jpg", alt: "Cô dâu tóc dài trong váy ren", tone: 0 }, { src: "/images/photo-45.jpg", alt: "Cặp đôi trong studio xanh nhạt", tone: 0 },
];

export const heroTagline = "Lưu giữ khoảnh khắc yêu thương theo cách tinh tế nhất.";

export interface Service { no: string; title: string; text: string; points: string[]; img: Img }
export const services: Service[] = [
  { no: "01", title: "Chụp ảnh cưới & album", text: "Studio và ngoại cảnh với concept Hàn Quốc, vintage hay hiện đại, cùng sự hỗ trợ tạo dáng tự nhiên.",
    points: ["Concept riêng theo câu chuyện của bạn", "Phim trường Jolie và ngoại cảnh Bảo Lộc", "Album thiết kế tinh tế, hậu kỳ chỉn chu"], img: { src: "/images/photo-21.jpg", alt: "Chụp ảnh cưới ngoại cảnh", tone: 0 } },
  { no: "02", title: "May & thuê váy cưới", text: "Bộ sưu tập váy cưới đa dạng phong cách, may đo hoặc cho thuê, chỉnh sửa vừa vặn cho từng cô dâu.",
    points: ["May đo theo số đo cô dâu", "Cho thuê váy cưới, váy dạm ngõ, vest", "Nhiều phong cách: cổ điển, tối giản, lãng mạn"], img: { src: "/images/photo-15.jpg", alt: "Váy cưới satin", tone: 0 } },
  { no: "03", title: "Makeup cô dâu", text: "Lớp nền tự nhiên, bền đẹp, đúng tinh thần từng bộ ảnh và trọn vẹn suốt ngày cưới.",
    points: ["Trang điểm cô dâu và làm tóc", "Phong cách tự nhiên, tôn nét riêng", "Hỗ trợ chỉnh sửa trong ngày cưới"], img: { src: "/images/photo-09.jpg", alt: "Cô dâu được làm tóc", tone: 0 } },
  { no: "04", title: "Quay phim cưới", text: "Ghi lại trọn vẹn nghi lễ, tiệc cưới và những cảm xúc chỉ xuất hiện một lần trong đời.",
    points: ["Quay nghi lễ và tiệc cưới", "Phim ngắn cảm xúc, dễ chia sẻ", "Bàn giao đúng hẹn"], img: { src: "/images/photo-17.jpg", alt: "Lễ dạm ngõ", tone: 0 } },
  { no: "05", title: "Dịch vụ cưới trọn gói", text: "Kết hợp ảnh cưới, váy, makeup và quay phim trong một gói linh hoạt, tiết kiệm chi phí và thời gian.",
    points: ["Một đầu mối tư vấn duy nhất", "Gói chụp linh hoạt theo ngân sách", "Lịch trình rõ ràng từ đầu đến cuối"], img: { src: "/images/photo-24.jpg", alt: "Cô dâu bên xe cổ", tone: 0 } },
];

export const process: { t: string; d: string; w: number; h: number; img: Img }[] = [
  { t: "Tư vấn", d: "Lắng nghe mong muốn và gợi ý gói phù hợp.", w: 2048, h: 1434, img: { src: "/images/tu-van.jpg", alt: "Tư vấn gói chụp", tone: 0 } },
  { t: "Chọn concept", d: "Thống nhất phong cách, trang phục và lịch chụp.", w: 1463, h: 2048, img: { src: "/images/concept.jpg", alt: "Chọn concept", tone: 0 } },
  { t: "Thực hiện", d: "Makeup, thử váy và chụp hình thoải mái.", w: 2048, h: 1434, img: { src: "/images/thuc-hien.jpg", alt: "Buổi chụp", tone: 0 } },
  { t: "Nhận sản phẩm", d: "Ảnh, album và phim cưới bàn giao đúng hẹn.", w: 2048, h: 1366, img: { src: "/images/ban-giao.jpg", alt: "Nhận sản phẩm", tone: 0 } },
];


export const portfolio: { img: Img; couple: string; place: string }[] = [
  { img: { src: "/images/photo-20.jpg", alt: "Concept studio hoa đỏ", tone: 0 }, couple: "Studio hoa đỏ", place: "Phim trường Jolie" },
  { img: { src: "/images/photo-34.jpg", alt: "Concept rừng thông", tone: 0 }, couple: "Rừng thông", place: "Ngoại cảnh Bảo Lộc" },
  { img: { src: "/images/photo-24.jpg", alt: "Concept vintage xe cổ", tone: 0 }, couple: "Vintage xe cổ", place: "Ngoại cảnh" },
  { img: { src: "/images/photo-13.jpg", alt: "Concept studio tối giản", tone: 0 }, couple: "Studio tối giản", place: "Phim trường Jolie" },
  { img: { src: "/images/photo-28.jpg", alt: "Concept đồi cỏ", tone: 0 }, couple: "Đồi cỏ voan dài", place: "Ngoại cảnh Bảo Lộc" },
  { img: { src: "/images/photo-48.jpg", alt: "Concept xanh nhạt", tone: 0 }, couple: "Xanh nhạt trong trẻo", place: "Phim trường Jolie" },
];

export const about = {
  title: "Câu chuyện của Jolie",
  paragraphs: [
    "Mỗi cặp đôi là một câu chuyện riêng. Jolie lắng nghe để kể câu chuyện ấy thật tự nhiên và chân thật.",
    "Từ buổi tư vấn đầu tiên đến khi nhận bộ ảnh cuối cùng, đội ngũ nhiếp ảnh, makeup và tư vấn luôn đồng hành để bạn thoải mái trọn vẹn.",
  ],
};


export const address = "803 Trần Phú, Bảo Lộc, Lâm Đồng";

export const contact = {
  phone: "0975 392 393",
  email: "aocuoijolie393@gmail.com",
  facebook: "https://www.facebook.com/aocuoijolie/",
  messenger: "https://m.me/aocuoijolie",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=11.543669,107.804787",
  mapEmbed: "https://maps.google.com/maps?q=11.543669,107.804787&z=17&hl=vi&output=embed",
};

const order = <T,>(a: readonly T[], idx: number[]) => idx.map((i) => a[i]);

export interface Couple { name: string; concept: string; quote: string; photos: readonly string[] }
// Lời feedback dưới đây là nội dung MẪU – thay bằng lời của khách thật trước khi gửi/công bố.
export const couples: Couple[] = [
  { name: "Quang & Linh", quote: "Từ chọn trang phục, xe cổ đến địa điểm đều được tư vấn rất kỹ. Mình hài lòng nhất là cảm giác thoải mái, ảnh ra đúng chất vintage như mong muốn.", concept: "Vintage bên xe cổ – kiêu kỳ, cổ điển", photos: order(albums.quangLinh, [2, 3, 4, 0, 1]) },
  { name: "Thắng & Trang", quote: "Ánh sáng và tông vàng trong bộ ảnh đẹp hơn tụi mình tưởng tượng. Đội ngũ nhẹ nhàng, hướng dẫn tận tình nên cả hai tự tin trước ống kính.", concept: "Ánh sáng vàng – sâu lắng, điện ảnh", photos: order(albums.thangTrang, [2, 1, 0, 3]) },
  { name: "Thanh & Bích", quote: "Váy cưới vừa vặn, makeup tự nhiên và hậu kỳ rất tinh tế. Nhìn lại bộ ảnh, tụi mình vẫn nhớ nguyên cảm xúc của ngày hôm đó.", concept: "Studio tối – huyền ảo và sang trọng", photos: order(albums.thanhBich, [3, 5, 4, 6, 1, 2, 0]) },
  { name: "Hậu & Sa", quote: "Hai đứa vốn không thích tạo dáng, vậy mà các bạn ở Jolie khiến cả buổi chụp toàn tiếng cười. Concept Song Hỷ đỏ ra ảnh vui và rất có hồn, ai xem cũng khen.", concept: "Song Hỷ đỏ – nồng nàn và vui tươi", photos: order(albums.hauSa, [1, 3, 0, 2, 4]) },
];

export const concept = {
  name: "Celestial Touch",
  tagline: "Concept mùa mới",
  text: "Rừng thông, voan trắng và những khoảnh khắc rất khẽ. Một concept dành cho cặp đôi yêu sự tự nhiên, thanh thoát.",
  photos: albums.concept,
};

export const moreStoriesUrl = "https://www.facebook.com/aocuoijolie/";

export const marquee = ["Chụp ảnh cưới", "Váy cưới", "Makeup cô dâu", "Quay phim cưới", "Cưới trọn gói"];

export const ecosystem = {
  title: "Hệ sinh thái Jolie",
  items: [
    { no: "01", name: "Jolie Baby", desc: "Ảnh em bé", text: "Lưu giữ những ngày đầu đời nhỏ xíu và trong trẻo của con.", img: { src: "/images/jolie-baby.jpg", alt: "Jolie Baby", tone: 1 } as Img },
    { no: "02", name: "Jolie Wedding Studio", desc: "Ảnh cưới & váy cưới", text: "Ảnh cưới, váy cưới, makeup và quay phim cho ngày trọng đại của bạn.", img: { src: "/images/jolie-wedding.jpg", alt: "Jolie Wedding Studio", tone: 0 } as Img },
    { no: "03", name: "Jolie Family", desc: "Ảnh gia đình", text: "Những khoảnh khắc đoàn tụ ấm áp của cả nhà trong một bộ ảnh.", img: { src: "/images/jolie-family.jpg", alt: "Jolie Family", tone: 4 } as Img },
  ],
};

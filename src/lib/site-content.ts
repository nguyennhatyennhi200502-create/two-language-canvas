export type Language = "vi" | "en";
export const brand = "Life Skills & Human Development Education";
export const gaps = {
  vi: {
    title: "NHỮNG KHOẢNG TRỐNG HIỆN TẠI",
    items: [
      {
        title: "Kiến thức rời rạc",
        body: "Giáo dục truyền thống thường tiếp cận kỹ năng như những công cụ tách biệt thay vì một tổng thể thống nhất. Khi thiếu đi một khung tư duy liên kết, kiến thức dễ bị phân mảnh và khó áp dụng vào thực tế phức tạp.",
      },
      {
        title: "Khoảng cách năng lực",
        body: "Sở hữu nhiều kỹ năng không đồng nghĩa với việc có năng lực thực thụ. Trước những biến cố hay áp lực, nhiều người thiếu đi nội lực vững vàng và sự linh hoạt để chuyển hóa kiến thức thành hành động hiệu quả.",
      },
      {
        title: "Sự cô lập bản thân",
        body: "Việc chỉ chạy theo các thành tựu bên ngoài dễ khiến con người mất kết nối với giá trị cốt lõi của chính mình và cộng đồng. Sự phát triển bền vững đòi hỏi sự hòa hợp giữa thấu hiểu nội tâm và kết nối xã hội.",
      },
    ],
  },
  en: {
    title: "THE GAPS WE SEE",
    items: [
      {
        title: "Fragmented Knowledge",
        body: "Traditional learning often treats skills as isolated tools rather than parts of a whole. Without a unifying framework, knowledge remains scattered, making it hard to apply in complex, real-world situations.",
      },
      {
        title: "The Capability Gap",
        body: "Having technical skills does not automatically translate into true capability. When facing uncertainty or pressure, many lack the inner resilience and adaptability needed to turn what they know into effective action.",
      },
      {
        title: "Isolation of Self",
        body: "Focusing purely on external achievement often disconnects us from our core values and others. Sustainable growth requires bridging inward self-awareness with meaningful outward connection.",
      },
    ],
  },
};
export const philosophies = [
  [
    "Hiểu trước khi thích nghi",
    "Understanding before Adapting",
    "Hiểu bản thân và hoàn cảnh trước khi thích nghi với kỳ vọng bên ngoài.",
    "Understand yourself and your context before adapting to external expectations.",
  ],
  [
    "Tự chủ thay vì chỉ tuân theo",
    "Autonomy before Conformity",
    "Nuôi dưỡng khả năng suy xét, lựa chọn và chịu trách nhiệm.",
    "Cultivate judgment, choice and responsibility.",
  ],
  [
    "Năng lực thay vì ghi nhớ",
    "Competence over Memorization",
    "Học để vận dụng trong những bối cảnh thực tế của cuộc sống.",
    "Learn to apply knowledge in real-life contexts.",
  ],
  [
    "Kết nối đi cùng ranh giới",
    "Connection with Boundaries",
    "Tôn trọng, đồng cảm, hợp tác và gìn giữ giới hạn cá nhân.",
    "Respect, empathy and cooperation with personal boundaries.",
  ],
  [
    "Phát triển trong suốt cuộc đời",
    "Development throughout Life",
    "Không ngừng học hỏi, phản tư và điều chỉnh.",
    "Keep learning, reflecting and adapting throughout life.",
  ],
] as const;
export const lifeGroups = [
  ["Nhận thức bản thân", "Self-awareness"],
  ["Năng lực cảm xúc", "Emotional Skills"],
  ["Năng lực quan hệ", "Interpersonal Skills"],
  ["Năng lực tư duy", "Cognitive Skills"],
  ["Năng lực quản trị cuộc sống", "Life Management"],
  ["Năng lực xã hội và công dân", "Social & Civic Skills"],
  ["Năng lực tư duy hợp lý", "Rational Thinking"],
  ["Năng lực điều hòa cảm xúc và hành vi", "Emotional & Behavioural Regulation"],
] as const;
export const clusters = [
  {
    vi: "Phát triển nhận thức",
    en: "Cognitive Development",
    domains: [
      ["Tìm tòi & khám phá", "Inquiry & Exploration"],
      ["Nhận thức & kiến tạo ý nghĩa", "Cognition & Sensemaking"],
    ],
  },
  {
    vi: "Phát triển cá nhân",
    en: "Personal Development",
    domains: [
      ["Giao tiếp & biểu đạt", "Communication & Expression"],
      ["Thấu hiểu bản thân & định hướng", "Self-Understanding & Direction"],
      ["Tính chủ động & quản trị nguồn lực", "Agency & Resource Management"],
    ],
  },
  {
    vi: "Phát triển thân thể & quan hệ",
    en: "Embodied & Relational Development",
    domains: [
      ["Nhận biết cơ thể & an sinh", "Embodied Awareness & Wellbeing"],
      ["Nhận biết tình huống & phân định rủi ro", "Situational Awareness & Risk Discernment"],
      ["Năng lực cảm xúc & quan hệ", "Emotional & Relational Competence"],
    ],
  },
  {
    vi: "Phát triển thích ứng",
    en: "Adaptive Development",
    domains: [["Điều hòa căng thẳng & thích ứng", "Stress Regulation & Adaptability"]],
  },
] as const;
export const frameworkStructure = {
  lifeGroups: 8,
  clusters: 4,
  domains: 9,
  subCompetencies: 36,
  status: "working-draft",
} as const;
export const foundationCourse = {
  slug: "understanding-yourself",
  status: "proposed",
  registrationOpen: false,
} as const;
export const navItems = [
  { to: "/about", vi: "Về chúng tôi", en: "About" },
  { to: "/framework", vi: "Khung năng lực", en: "Framework" },
  { to: "/learning", vi: "Cách học", en: "Learning" },
  { to: "/courses", vi: "Khóa học", en: "Courses" },
  { to: "/knowledge", vi: "Tri thức", en: "Knowledge" },
  { to: "/community", vi: "Cộng đồng", en: "Community" },
] as const;
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ${brand}` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | ${brand}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

import type { Copy } from "./content";

const same = (value: string): Copy => ({ en: value, id: value });

export type Entry = {
  /** Leave out to show an entry without dates */
  period?: Copy;
  title: string;
  organization: string;
  detail: Copy;
};

export const aboutPage = {
  label: { en: "About me", id: "Tentang aku" },
  title: {
    en: "Experience in engineering, design and education",
    id: "Pengalaman di engineering, desain, dan pendidikan",
  },
  intro: {
    en: "I am a software engineer. Since 2019, I have worked on learning products and training programs at Ruangguru, alongside teaching and mentoring.",
    id: "Aku software engineer. Sejak 2019, aku mengembangkan produk belajar dan program pelatihan di Ruangguru, sambil mengajar dan mentoring.",
  },
  experienceTitle: { en: "Experience", id: "Pengalaman" },
  teachingTitle: { en: "Teaching and community", id: "Mengajar dan komunitas" },
  educationTitle: { en: "Education", id: "Pendidikan" },
  skillsTitle: { en: "What I work with", id: "Bidang keahlian" },
};

const present: Copy = { en: "present", id: "sekarang" };

export const experience: Entry[] = [
  {
    period: { en: `Nov 2026 – ${present.en}`, id: `Nov 2026 – ${present.id}` },
    title: "Business Operations & Growth Lead (Acting)",
    organization: "Ruangguru",
    detail: {
      en: "Lead bootcamp and corporate training programs together with cross-functional teams.",
      id: "Memimpin program bootcamp dan training perusahaan bersama tim lintas fungsi.",
    },
  },
  {
    period: { en: `May 2026 – ${present.en}`, id: `Mei 2026 – ${present.id}` },
    title: "AI Corporate Trainer",
    organization: "Ruangguru for Business",
    detail: {
      en: "Deliver AI training for company teams, from productivity to data analytics and automation.",
      id: "Membawakan training AI untuk tim perusahaan, dari produktivitas hingga analisis data dan otomasi.",
    },
  },
  {
    period: { en: `2023 – ${present.en}`, id: `2023 – ${present.id}` },
    title: "Software Engineer",
    organization: "Ruangguru",
    detail: {
      en: "Started on the AI platform (2023–2024), then also served as Developer Advocate (2024–2025). Develop AI-powered learning products, including AiRIS for K–12 and Global English App for ages 3–6, with React Native, Next.js and TypeScript.",
      id: "Mulai di AI platform (2023–2024), lalu juga berperan sebagai Developer Advocate (2024–2025). Mengembangkan produk belajar berbasis AI, termasuk AiRIS untuk K–12 dan Global English App untuk usia 3–6 tahun, dengan React Native, Next.js, dan TypeScript.",
    },
  },
  {
    period: same("2022 – 2023"),
    title: "Senior User Interface Designer",
    organization: "Ruangguru",
    detail: {
      en: "Architected Ruangguru’s design system from the ground up, including tokens, component hierarchy and contribution guidelines.",
      id: "Membangun design system Ruangguru dari awal, mencakup design token, hierarki komponen, dan panduan kontribusi.",
    },
  },
  {
    period: same("2021 – 2022"),
    title: "User Interface Designer",
    organization: "Ruangguru",
    detail: {
      en: "Designed interfaces for K–12 products: Brain Academy, English Academy and Core Live.",
      id: "Mendesain antarmuka produk K–12: Brain Academy, English Academy, dan Core Live.",
    },
  },
  {
    period: same("2019 – 2021"),
    title: "Marketing Engineer to Senior Marketing Engineer",
    organization: "Ruangguru",
    detail: {
      en: "Started as an intern. Led web delivery across ruangguru.com, Ruangkerja and Brain Academy, with work on Core Web Vitals and technical SEO.",
      id: "Berawal dari magang. Memimpin pengerjaan web ruangguru.com, Ruangkerja, dan Brain Academy, termasuk Core Web Vitals dan SEO teknis.",
    },
  },
  {
    period: same("2023"),
    title: "UI/UX Designer",
    organization: "Solecode",
    detail: {
      en: "Led client product design from discovery and wireframes to interfaces ready for engineering.",
      id: "Memimpin desain produk klien dari discovery dan wireframe sampai antarmuka siap dikembangkan.",
    },
  },
  {
    period: same("2022"),
    title: "Frontend Developer",
    organization: "iMpulse Digital",
    detail: {
      en: "Built a bilingual, responsive marketing blog with technical SEO.",
      id: "Membangun blog pemasaran dwibahasa yang responsif dengan SEO teknis.",
    },
  },
];

export const teaching: Entry[] = [
  {
    period: { en: `2019 – ${present.en}`, id: `2019 – ${present.id}` },
    title: "Founder & Mentor",
    organization: "@maretacodes",
    detail: {
      en: "AI and tech learning content for 14K+ followers on Instagram and 26K+ on TikTok, plus free events. Ran free 1-on-1 vibe coding mentoring for 100+ participants over two months.",
      id: "Konten belajar AI dan teknologi untuk 14 ribu+ pengikut Instagram dan 26 ribu+ pengikut TikTok, serta acara belajar gratis. Menjalankan mentoring vibe coding 1-on-1 gratis untuk 100+ peserta selama dua bulan.",
    },
  },
  {
    period: same("2023 – 2026"),
    title: "Career Coaching Mentor",
    organization: "Sisters in Tech by RISTEK, Universitas Indonesia",
    detail: {
      en: "Coached 39 women on software engineering portfolios, interviews and careers.",
      id: "Membimbing 39 perempuan tentang portofolio software engineering, interview, dan karier.",
    },
  },
  {
    period: same("2024 – 2025"),
    title: "Mentor",
    organization: "Skill Academy by Ruangguru",
    detail: {
      en: "Full-stack engineering (2024), and AI with Python (2025).",
      id: "Full-stack engineering (2024), serta AI dengan Python (2025).",
    },
  },
  {
    period: { en: `2023 – ${present.en}`, id: `2023 – ${present.id}` },
    title: "Guest Speaker",
    organization: "Dunia Coding, Domainesia, Qwords, AI Ready ASEAN",
    detail: {
      en: "Vibe coding, computer vision, WordPress, AI and UI/UX, for audiences including small business owners, civil servants and K–12 educators.",
      id: "Vibe coding, computer vision, WordPress, AI, dan UI/UX untuk beragam peserta, termasuk pelaku UMKM, ASN, dan pendidik K–12.",
    },
  },
];

export const education: Entry[] = [
  {
    title: "Information Systems",
    organization: "Universitas Terbuka",
    detail: { en: "Completed while working full-time.", id: "Diselesaikan sambil bekerja penuh waktu." },
  },
  {
    title: "Software Engineering",
    organization: "Politeknik Negeri Bandung",
    detail: { en: "Best Graduate and Best Final Project.", id: "Lulusan Terbaik dan Tugas Akhir Terbaik." },
  },
];

export const skills: { group: Copy; items: string }[] = [
  {
    group: { en: "Engineering and AI", id: "Engineering dan AI" },
    items: "React, Next.js, React Native, TypeScript, JavaScript, Python, Firebase, LLM integration, n8n",
  },
  {
    group: { en: "Product design", id: "Desain produk" },
    items: "UI/UX, prototyping, Figma, design systems",
  },
  {
    group: { en: "Learning design", id: "Desain pembelajaran" },
    items: "Curriculum development, project-based learning, bootcamp instruction, corporate and community training",
  },
];

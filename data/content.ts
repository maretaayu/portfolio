/**
 * All copy for the home page, header and footer, in Indonesian and English.
 * Voice: first person, casual but professional. Concrete facts over slogans.
 */
export type Copy = { en: string; id: string };

const same = (value: string): Copy => ({ en: value, id: value });

/** Page titles and descriptions shown in search results and link previews. */
export const seo = {
  home: {
    title: {
      en: "Learn AI with Mareta Ayu Handanari | AI Trainer",
      id: "Belajar AI bareng Mareta Ayu Handanari | AI Trainer",
    },
    description: {
      en: "Learn to make the most of AI with Mareta Ayu Handanari (@maretacodes), AI corporate trainer and software engineer. Training, mentoring and talks.",
      id: "Belajar dan optimalkan AI bersama Mareta Ayu Handanari (@maretacodes), AI corporate trainer & software engineer. Training, mentoring, pembicara.",
    },
  },
  about: {
    title: { en: "About: Experience and Teaching", id: "Tentang: Pengalaman dan Mengajar" },
    description: {
      en: "Experience of Mareta Ayu Handanari as a software engineer, UI designer, AI trainer and mentor, with education and awards.",
      id: "Pengalaman Mareta Ayu Handanari sebagai software engineer, UI designer, AI trainer, dan mentor, beserta pendidikan dan penghargaan.",
    },
  },
  stories: {
    title: { en: "Stories on Tech, AI and Learning", id: "Tulisan Seputar Teknologi, AI, dan Belajar" },
    description: {
      en: "Writing by Mareta (@maretacodes) on software engineering, AI, careers and learning.",
      id: "Tulisan Mareta (@maretacodes) seputar software engineering, AI, karier, dan proses belajar.",
    },
  },
};

export const nav = [
  { href: "/about", label: { en: "About", id: "Tentang" } },
  { href: "/#creator", label: same("@maretacodes") },
  { href: "/vibe-coding", label: same("Mentoring") },
  { href: "/#training", label: { en: "Teaching", id: "Mengajar" } },
  { href: "/#collaborate", label: { en: "Collaborate", id: "Kolaborasi" } },
];

export const common = {
  talk: { en: "Get in touch", id: "Hubungi aku" },
};

export const photoAlt = {
  recognition: {
    en: "Mareta holding the Motivator of the Semester trophy and certificate",
    id: "Mareta memegang trofi dan sertifikat Motivator of the Semester",
  },
  story: {
    en: "Mareta guiding participants during a hands-on AI class",
    id: "Mareta mendampingi peserta dalam kelas praktik AI",
  },
  creator: { en: "Mareta smiling at an AI Ready ASEAN event", id: "Mareta tersenyum di acara AI Ready ASEAN" },
  corporate: {
    en: "Mareta helping a table of participants at a company training",
    id: "Mareta membantu satu meja peserta di training perusahaan",
  },
  community: {
    en: "Group photo with participants of an AI Ready ASEAN session",
    id: "Foto bersama peserta sesi AI Ready ASEAN",
  },
  speaking: {
    en: "Mareta presenting at a company training",
    id: "Mareta membawakan materi di training perusahaan",
  },
};

export const hero = {
  kicker: same("Mareta Ayu Handanari · AI Corporate Trainer & Software Engineer"),
  title: {
    en: "Helping you learn AI and make the most of it.",
    id: "Bantu kamu belajar dan mengoptimalkan AI.",
  },
  summary: {
    en: "For company teams and individuals: training, mentoring and @maretacodes content you can put into practice right away.",
    id: "Untuk tim perusahaan maupun individu: training, mentoring, dan konten @maretacodes yang bisa langsung kamu praktikkan.",
  },
  primaryCta: { en: "Start learning", id: "Mulai belajar" },
  secondaryCta: { en: "The story", id: "Cerita Mareta" },
  photoAlt: {
    en: "Mareta helping participants during an AI Ready ASEAN session",
    id: "Mareta mendampingi peserta di sesi AI Ready ASEAN",
  },
  stats: [
    { value: same("14"), label: { en: "AI classes for company teams in 2026", id: "kelas AI untuk tim perusahaan di 2026" } },
    { value: same("4.9/5.0"), label: { en: "participant rating", id: "rating dari peserta" } },
    { value: same("100+"), label: { en: "mentored 1-on-1 in vibe coding", id: "peserta mentoring 1-on-1 vibe coding" } },
    { value: same("40K+"), label: { en: "followers on Instagram and TikTok", id: "followers Instagram dan TikTok" } },
  ],
};

export const story = {
  label: { en: "My story", id: "Ceritaku" },
  title: {
    en: "I wanted to be a teacher. Now I teach in many places.",
    id: "Dulu ingin jadi guru, sekarang mengajar di banyak tempat.",
  },
  paragraphs: [
    {
      en: "I hated coding in college and wanted to design. After becoming a UI/UX designer, I got curious about how products are actually built, so I started over as a software engineer.",
      id: "Waktu kuliah aku tidak suka coding dan ingin jadi desainer. Setelah menjadi UI/UX designer, aku penasaran bagaimana produk benar-benar dibuat, lalu mulai lagi sebagai software engineer.",
    },
    {
      en: "Design taught me empathy and engineering taught me to build. Both brought me back to my childhood dream of teaching.",
      id: "Desain mengajariku berempati, engineering mengajariku membangun. Keduanya membawaku kembali ke cita-cita masa kecil: mengajar.",
    },
  ],
  cta: { en: "See my experience", id: "Lihat pengalamanku" },
  instagram: { en: "Read the story on Instagram", id: "Baca ceritanya di Instagram" },
};

export const creator = {
  label: same("@maretacodes"),
  title: { en: "Hmm, what are we learning today?", id: "Hmm, hari ini belajar apa, ya?" },
  description: {
    en: "AI, coding and study tips, all shared on @maretacodes.",
    id: "AI, coding, sampai study tips, aku bagikan di @maretacodes.",
  },
  followers: same("followers"),
  platforms: { instagram: "14K+", tiktok: "26K+" },
  topicsTitle: { en: "What I cover", id: "Topik yang sering dibahas" },
  topics: [
    {
      title: { en: "AI and vibe coding", id: "AI dan vibe coding" },
      description: { en: "From daily work to apps", id: "Untuk kerja dan bikin aplikasi" },
    },
    {
      title: { en: "Study tips", id: "Tips belajar" },
      description: { en: "Easier ways to learn", id: "Cara belajar yang lebih mudah" },
    },
    {
      title: { en: "Tech careers", id: "Karier di tech" },
      description: { en: "Portfolios and interviews", id: "Portofolio dan interview" },
    },
  ],
};

export const training = {
  label: { en: "Teaching", id: "Mengajar" },
  title: { en: "In company classrooms", id: "Di ruang kelas perusahaan" },
  description: {
    en: "Teams at PLN, Pupuk Indonesia, RSCM, Prolink Indonesia and Forisa bring different work to class. The goal stays the same: use AI on that work, from administration and data analysis to building their own apps.",
    id: "Tim dari PLN, Pupuk Indonesia, RSCM, Prolink Indonesia, dan Forisa datang dengan pekerjaan yang berbeda. Targetnya sama: AI terpakai di pekerjaan itu, mulai dari administrasi dan analisis data sampai membuat aplikasi sendiri.",
  },
  rating: { score: 4.9, text: "4.9/5.0", label: { en: "participant rating", id: "rating dari peserta" } },
  filters: {
    all: { en: "All", id: "Semua" },
    pln: same("PLN"),
    other: { en: "Others", id: "Lainnya" },
  },
  offline: same("Offline"),
  communityTitle: { en: "Tech learning for everyone", id: "Belajar teknologi untuk semua kalangan" },
  community: [
    { value: "500+", label: { en: "small business owners", id: "pelaku UMKM" } },
    {
      value: "100+",
      label: { en: "civil servants at the Ministry of Villages", id: "ASN di Kementerian Desa" },
    },
    { value: "100+", label: { en: "K–12 educators", id: "pendidik K–12" } },
    {
      value: "39",
      label: {
        en: "women in Sisters in Tech by RISTEK, Universitas Indonesia",
        id: "perempuan di Sisters in Tech RISTEK, Universitas Indonesia",
      },
    },
  ],
  previous: { en: "Previous programs", id: "Program sebelumnya" },
  next: { en: "Next programs", id: "Program berikutnya" },
};

/**
 * `id` is quoted word for word from what participants wrote: do not edit it.
 * `en` is a translation of that original.
 */
export const testimonials = {
  label: { en: "Testimonials", id: "Testimoni" },
  title: { en: "From 1-on-1 vibe coding mentees", id: "Kata peserta 1-on-1 vibe coding" },
  cta: { en: "See the mentoring program", id: "Lihat program mentoring" },
  pause: { en: "Pause scrolling", id: "Jeda gerakan" },
  play: { en: "Resume scrolling", id: "Lanjutkan gerakan" },
  translated: { en: "Translated from Indonesian", id: "" },
  items: [
    {
      name: "Muhammad Luqmanul Hakim",
      role: "DevOps Intern",
      quote: {
        id: "jadi tau lebih banyak fungsi AI yang bisa dipakai, orangnya ramah.",
        en: "Now I know many more AI features I can use, and the mentor is friendly.",
      },
    },
    {
      name: "Putri",
      role: "Student",
      quote: {
        id: "Pengajar sangat ramah, cocok untuk pemula seperti aku. Belajar menjadi menyenangkan karena diajari setiap step by step nya :)",
        en: "The teacher is very friendly and great for a beginner like me. Learning was fun because I was taught step by step :)",
      },
    },
    {
      name: "Ferry Farhan",
      role: "Site Engineer, Prosys Bangun Persada",
      quote: {
        id: "Merasa sangat beruntung sekali dapat insigt dan ilmu baru tentang vibe coding, jadi semakin semangat dan tertarik buat coba-coba build project, thank yo ka mareta ilmunya sangat bermanfaat, baarakallahu fiik",
        en: "I feel very lucky to get new insights and knowledge about vibe coding. Now I'm even more excited and interested in trying to build projects. Thank you, Mareta, this was really useful. Baarakallahu fiik.",
      },
    },
    {
      name: "Adinda",
      role: "Student",
      quote: {
        id: "Kelas 1:1 vibe coding bareng Mareta seru dan sangat ngebantu newbie kayak aku. Penjelasannya santai dan gampang dipahami. Makasih ya, Mareta!",
        en: "The 1:1 vibe coding class with Mareta was fun and really helpful for a newbie like me. The explanations were relaxed and easy to understand. Thank you, Mareta!",
      },
    },
    {
      name: "Alea Keneisha",
      role: "Fresh graduate",
      quote: {
        id: "Seru bgt jujurrr vibe codingnya dan lengkap bgt dijelasin sampai path career apa yg harus aku kejar dan skill apa yg harus aku fokusin, jadi tertarik buat belajar ngoding lagi sih, thanks a lot kak mareta!",
        en: "Honestly the vibe coding was so much fun, and the explanation was really thorough, down to which career path I should go for and which skills to focus on. It made me interested in learning to code again. Thanks a lot, Mareta!",
      },
    },
    {
      name: "Ashilla Athali",
      role: "Student",
      quote: {
        id: "Senang sekali bisa ikutan kelas 1:1 vibes coding bareng kak Mareta. Penjelasannya keren dan detail sekali, jadi makin banyak eksplor tentang vibes coding dan rekomen ilmu lainnya. Terima kasih banyak, semangat dan sukses selalu buat kak Mareta!!",
        en: "So happy I could join the 1:1 vibe coding class with Mareta. The explanations were great and very detailed, so I explored vibe coding even more and got recommendations for other things to learn. Thank you so much, keep it up and all the best, Mareta!!",
      },
    },
    {
      name: "Akbar Pangestu",
      role: "University Darunnajah",
      quote: {
        id: "it was so insightfull",
        en: "It was so insightful.",
      },
    },
    {
      name: "Nuriyatus Sholihah",
      role: "Assist PM",
      quote: {
        id: "Sangaat2 berguna sekali ilmu yang diajarkan kak maretaa, banyak istilah2 yang sebelumnya aku ga tau jadi tau.. cocokk jadii doseenn kakk, hehe ngejelasinnya tuh kek nyaman dan bikin paham sihh...keren bgdd pokoknyaa!!",
        en: "What Mareta taught was super useful, and I now know many terms I didn't before. You'd make a great lecturer, hehe. The way you explain feels comfortable and really makes things click. So cool!!",
      },
    },
    {
      name: "Kartika A",
      role: "Product ops",
      quote: {
        id: "Keren banget Mba Mareta, aku belajr banyak dan masih pengen kulik kulik lebih dalam lagi.",
        en: "So great, Mareta. I learned a lot and still want to dig even deeper.",
      },
    },
    {
      name: "Ziqry Zaelhani Pane",
      role: "Student",
      quote: {
        id: "Jujur sesi ini lebih ke perkenalan aku sama Anti Gravity. Karena sebelumnya aku sendiri belum pernah pakai anti gravity. Biasanya kalau pun vibe coding aku selalu manual. Prompting ke AI nya terus copy paste source code yang dikasih AI nya. Terus run di vs code, baru kalau error salin lagi kodenya buat di paste ke AI nya. Ya kurang lebih begitu sihhh. Penyampaian dari kak Mareta juga menurutku oke, mudah dimengerti. The best lahh pokoknya",
        en: "Honestly, this session was more of my introduction to Antigravity, since I had never used it before. When I vibe coded, I usually did it manually: prompt the AI, copy and paste the code it gave me, run it in VS Code, and if there was an error, copy the code again and paste it back to the AI. That was roughly it. I think Mareta's delivery was good and easy to understand. Simply the best.",
      },
    },
    {
      name: "Arumningtyas Putri Yofa",
      role: "Student",
      quote: {
        id: "KEREN BGT, SABAR DAN DETAIL. HERAN BGT KENAPA BISA SEPINTER INI TUTORNYA!!BESST",
        en: "SO GOOD, PATIENT AND DETAILED. HOW CAN THE TUTOR BE THIS SMART!! THE BEST",
      },
    },
  ],
};

/** Short videos from the classroom, shown under the training cards. */
export const showcase = {
  label: { en: "From the classroom", id: "Dari ruang kelas" },
  play: { en: "Play video", id: "Putar video" },
  pause: { en: "Pause video", id: "Jeda video" },
  soundOn: { en: "Turn sound on", id: "Nyalakan suara" },
  soundOff: { en: "Turn sound off", id: "Matikan suara" },
  items: [
    {
      id: "mobile",
      tab: "Mobile Development",
      // which part of the upright video stays visible when a phone screen crops it
      focus: "50% 50%",
      source: same("Mobile Development · PLN Sulselrabar Batch 2"),
      title: { en: "From zero to an installable app", id: "Dari nol sampai jadi aplikasi" },
      description: {
        en: "Participants built mobile apps with vibe coding, then produced APK files they could install themselves.",
        id: "Peserta membangun aplikasi mobile dengan vibe coding, lalu menghasilkan file APK yang bisa mereka install sendiri.",
      },
      video: "/videos/pln-sulselrabar-showcase.mp4",
      poster: "/videos/pln-sulselrabar-showcase.jpg",
      videoLabel: {
        en: "Video of mobile apps built by PLN Sulselrabar participants",
        id: "Video aplikasi mobile buatan peserta PLN Sulselrabar",
      },
    },
    {
      id: "excel",
      tab: "Excel with AI",
      focus: "50% 78%",
      source: same("Excel with AI · PLN Riau Batch 2"),
      title: { en: "From basic formulas to dashboards", id: "Dari formula dasar sampai dashboard" },
      description: {
        en: "Starting from the basics: formulas, IF, VLOOKUP and XLOOKUP, then PivotTables and a dashboard with slicers.",
        id: "Mulai dari dasar: formula, IF, VLOOKUP, dan XLOOKUP, lalu PivotTable dan dashboard dengan slicer.",
      },
      video: "/videos/pln-riau-excel.mp4",
      poster: "/videos/pln-riau-excel.jpg",
      videoLabel: {
        en: "Video of building a PivotTable and a dashboard in Microsoft Excel",
        id: "Video membuat PivotTable dan dashboard di Microsoft Excel",
      },
    },
  ],
};

export const recognition = {
  label: { en: "Recognition", id: "Pencapaian" },
  title: { en: "Awards", id: "Penghargaan" },
  featured: {
    year: same("2026"),
    title: same("Motivator of the Semester"),
    detail: {
      en: "From Ruangguru’s Internal Facilitator Community for the second semester of 2025, with a 4.9 out of 5 rating from participants.",
      id: "Dari Internal Facilitator Community Ruangguru untuk semester kedua 2025, dengan rating 4,9 dari 5 dari peserta.",
    },
  },
  /** Awards with documentation. The photo key is a file name in public/images/photos. */
  documented: [
    {
      year: same("2026"),
      title: same("The Customer Hero"),
      detail: same("Ruangguru"),
      photo: "award-customer-hero",
    },
    {
      year: same("2024"),
      title: same("CHIEF of the Year"),
      detail: {
        en: "One of five recipients across Ruangguru",
        id: "Satu dari lima penerima di seluruh Ruangguru",
      },
      photo: "award-chief",
    },
  ],
  others: [
    { year: "2020", title: same("CHIEF of the Division"), detail: same("Ruangguru") },
    {
      year: "2019",
      title: { en: "Best Graduate", id: "Lulusan Terbaik" },
      detail: same("Politeknik Negeri Bandung"),
    },
    {
      year: "2019",
      title: { en: "Best Final Project", id: "Tugas Akhir Terbaik" },
      detail: same("Politeknik Negeri Bandung"),
    },
    {
      year: "2018",
      title: { en: "Most Outstanding Software Engineering Student", id: "Mahasiswa Rekayasa Perangkat Lunak Berprestasi" },
      detail: same("Politeknik Negeri Bandung"),
    },
  ],
};

export const work = {
  label: { en: "Portfolio", id: "Portofolio" },
  title: { en: "Products I helped build", id: "Produk yang ikut kubuat" },
  description: {
    en: "I keep building while I teach, so my examples come from real work.",
    id: "Aku tetap membuat produk sambil mengajar, supaya contoh di kelas datang dari pekerjaan nyata.",
  },
  items: [
    {
      title: "AiRIS by Ruangguru",
      role: same("Software engineering"),
      description: {
        en: "An AI tutor for K–12 students, built with React Native, Next.js and TypeScript.",
        id: "AI tutor untuk siswa K–12, dikembangkan dengan React Native, Next.js, dan TypeScript.",
      },
      image: "/images/PortfolioAIRIS.png",
      href: "https://ai.ruangguru.com",
    },
    {
      title: "Ruangguru Design System",
      role: { en: "Design and code", id: "Desain dan kode" },
      description: {
        en: "Tokens, component libraries and guidelines used across product teams.",
        id: "Design token, component library, dan panduan yang dipakai lintas tim produk.",
      },
      image: "/images/PortfolioDesignSystem.png",
      href: "/frontend",
    },
    {
      title: "Brain Academy",
      role: { en: "UI design", id: "Desain UI" },
      description: {
        en: "A website redesign for Ruangguru’s tutoring program.",
        id: "Desain ulang website program bimbingan belajar Ruangguru.",
      },
      image: "/images/PortfolioBrainAcademy.png",
      href: "https://www.brainacademy.id",
    },
  ],
  allEngineering: { en: "Engineering projects", id: "Proyek engineering" },
  allDesign: { en: "Design projects", id: "Proyek desain" },
};

export const videos = {
  title: { en: "Free tutorials", id: "Tutorial gratis" },
  ebook: { en: "E-book on Mayar", id: "E-book di Mayar" },
  items: [
    {
      id: "BSHd1tLAJog",
      title: {
        en: "Build a responsive personal website with HTML and CSS, then deploy it",
        id: "Membuat website personal responsif dengan HTML & CSS hingga deploy",
      },
    },
    {
      id: "1ZGgcCYmvYU",
      title: { en: "Landing page UI design in Figma", id: "Desain UI landing page di Figma" },
    },
    {
      id: "-2kg-8ns8oE",
      title: {
        en: "Slicing a personal website with Bootstrap",
        id: "Slicing website personal dengan Bootstrap",
      },
    },
  ],
};

export const collaborate = {
  label: { en: "Work with me", id: "Kolaborasi" },
  title: same("Let’s collaborate!"),
  description: {
    en: "Mentoring, a talk or a private class? Share your goals and let’s plan it together.",
    id: "Mentoring, speaker, atau private class? Share your goals, kita bahas bareng.",
  },
  items: [
    {
      key: "mentoring" as const,
      title: { en: "1-on-1 mentoring", id: "Mentoring 1-on-1" },
      description: {
        en: "Get feedback on your portfolio, practise interviews, move into tech or shape an idea into a product.",
        id: "Dapatkan masukan untuk portofolio, latihan interview, persiapan pindah ke tech, atau mewujudkan ide menjadi produk.",
      },
    },
    {
      key: "speaking" as const,
      title: { en: "A speaker for your event", id: "Pembicara untuk acaramu" },
      description: {
        en: "Talks and workshops on AI, vibe coding, computer vision and UI/UX in the AI era.",
        id: "Talk dan workshop tentang AI, vibe coding, computer vision, serta UI/UX di era AI.",
      },
    },
    {
      key: "private" as const,
      title: { en: "A private class", id: "Kelas privat" },
      description: {
        en: "Material shaped around your small team, community or campus program.",
        id: "Materi yang disesuaikan untuk tim kecil, komunitas, atau program kampusmu.",
      },
    },
  ],
  corporate: {
    title: { en: "Training for your company", id: "Training untuk perusahaan" },
    description: {
      en: "AI corporate training, arranged through Ruangguru.",
      id: "AI corporate training, diselenggarakan melalui Ruangguru.",
    },
  },
};

export const contact = {
  title: same("Say hello!"),
  description: {
    en: "Have an idea or a question? Drop me an email.",
    id: "Ada ide atau pertanyaan? Drop me an email.",
  },
  email: { en: "Email me", id: "Kirim email" },
  copy: { en: "Copy", id: "Salin" },
  copied: { en: "Copied", id: "Tersalin" },
  options: {
    mentoring: {
      subject: { en: "1-on-1 mentoring", id: "Mentoring 1-on-1" },
      body: {
        en: "Hi Mareta,\n\nI’d like to ask about 1-on-1 mentoring.\n\nMy goal:\nWhere I am now:\nPreferred schedule:\n",
        id: "Halo Mareta,\n\nSaya ingin bertanya tentang mentoring 1-on-1.\n\nTujuan saya:\nPosisi saya saat ini:\nJadwal yang diinginkan:\n",
      },
    },
    speaking: {
      subject: { en: "Speaker invitation", id: "Undangan pembicara" },
      body: {
        en: "Hi Mareta,\n\nWe’d like to invite you to speak.\n\nEvent and organizer:\nDate and location:\nTopic:\nAudience:\n",
        id: "Halo Mareta,\n\nKami ingin mengundang Anda sebagai pembicara.\n\nNama acara dan penyelenggara:\nTanggal dan lokasi:\nTopik:\nPeserta:\n",
      },
    },
    private: {
      subject: { en: "Private class", id: "Kelas privat" },
      body: {
        en: "Hi Mareta,\n\nI’m interested in a private class.\n\nWhat we want to learn:\nNumber of participants:\nPreferred schedule:\n",
        id: "Halo Mareta,\n\nSaya tertarik dengan kelas privat.\n\nYang ingin dipelajari:\nJumlah peserta:\nJadwal yang diinginkan:\n",
      },
    },
  },
};

export const footer = {
  backToTop: { en: "Back to top", id: "Kembali ke atas" },
};

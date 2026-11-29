/** Copy and plans for the 1-on-1 vibe coding program page. */
import type { Copy } from "./content";
import type { PlanId } from "../lib/vibeCodingDb";

const same = (value: string): Copy => ({ en: value, id: value });

export const program = {
  seo: {
    title: { en: "1-on-1 Vibe Coding Mentoring", id: "Mentoring Vibe Coding 1-on-1" },
    description: {
      en: "Learn to build with AI in a live 1-on-1 vibe coding session with Mareta. Work on your own project, in one session or a four-session beginner program.",
      id: "Belajar membangun dengan AI lewat sesi vibe coding 1-on-1 bersama Mareta. Kerjakan proyekmu sendiri, dalam satu sesi atau program empat pertemuan.",
    },
  },
  hero: {
    label: { en: "1-on-1 vibe coding mentoring", id: "Mentoring vibe coding 1-on-1" },
    title: { en: "Learn to build with AI.", id: "Belajar membangun dengan AI." },
    ship: { en: "One-on-one. Ship your", id: "Sesi 1-on-1. Wujudkan" },
    words: {
      en: ["landing page", "SaaS app", "portfolio", "startup idea", "web app", "side project", "dream product"],
      id: ["landing page-mu", "aplikasi SaaS-mu", "portofoliomu", "ide startup-mu", "web app-mu", "side project-mu", "produk impianmu"],
    },
    summary: {
      en: "A personal vibe coding session with Mareta. No slides: just you, your project and real progress.",
      id: "Sesi vibe coding personal bersama Mareta. Tanpa slide: langsung kerjakan proyekmu sampai ada progres nyata.",
    },
    plansCta: { en: "View plans", id: "Lihat paket" },
    howCta: { en: "How it works", id: "Cara kerjanya" },
  },
  steps: {
    label: { en: "How it works", id: "Cara kerjanya" },
    title: { en: "Three steps to start", id: "Mulai dalam tiga langkah" },
    items: [
      {
        title: { en: "Pick a plan", id: "Pilih paket" },
        text: { en: "Choose the one that fits your goal and starting level.", id: "Sesuaikan dengan tujuan dan level awalmu." },
      },
      {
        title: { en: "Book your slot", id: "Pesan jadwal" },
        text: { en: "Pick a Saturday or Sunday at 13.00 WIB. Your time is confirmed within 24 hours.", id: "Pilih Sabtu atau Minggu pukul 13.00 WIB. Jadwalmu dikonfirmasi dalam 24 jam." },
      },
      {
        title: { en: "Build something", id: "Mulai membangun" },
        text: { en: "Live 1-on-1 on Google Meet. Real code, real feedback, real output.", id: "Sesi langsung 1-on-1 lewat Google Meet: kode, masukan, dan hasil yang nyata." },
      },
    ],
  },
  pricing: {
    label: { en: "Pricing", id: "Harga" },
    title: { en: "Pick your session", id: "Pilih sesimu" },
    description: {
      en: "Every plan is a live 1-on-1 session, never pre-recorded content.",
      id: "Semua paket berupa sesi langsung 1-on-1, bukan video rekaman.",
    },
    popular: { en: "Most popular", id: "Paling diminati" },
    soldOut: { en: "Quota full", id: "Kuota habis" },
    earlyBird: { en: "Early bird price", id: "Harga early bird" },
  },
  faq: {
    label: same("FAQ"),
    title: { en: "Common questions", id: "Pertanyaan yang sering muncul" },
    items: [
      {
        question: { en: "Do I need prior coding experience?", id: "Perlu pengalaman coding?" },
        answer: { en: "No. Vibe coding suits complete beginners. Bring your curiosity: the AI handles syntax, you handle the thinking.", id: "Tidak. Vibe coding cocok untuk pemula. Cukup bawa rasa ingin tahu: AI mengurus sintaks, kamu yang berpikir." },
      },
      {
        question: { en: "What platform do sessions use?", id: "Sesinya pakai platform apa?" },
        answer: { en: "Google Meet or Zoom with screen sharing. You code alongside the mentor in real time and get immediate feedback.", id: "Google Meet atau Zoom dengan berbagi layar. Kamu coding bersama mentor secara langsung dan dapat masukan saat itu juga." },
      },
      {
        question: { en: "How soon can I start after booking?", id: "Kapan bisa mulai setelah memesan?" },
        answer: { en: "You will get a confirmation within 24 hours. Most sessions start within 2–3 business days of confirmation.", id: "Konfirmasi dikirim dalam 24 jam. Sebagian besar sesi bisa dimulai 2–3 hari kerja setelahnya." },
      },
      {
        question: { en: "When do I receive my recording?", id: "Kapan rekaman dikirim?" },
        answer: { en: "For Pro and Vibe Starter, the recording is sent by email or Google Drive within 24 hours of the session.", id: "Untuk paket Pro dan Vibe Starter, rekaman dikirim lewat email atau Google Drive dalam 24 jam setelah sesi." },
      },
      {
        question: { en: "Is the free session still available?", id: "Apakah sesi gratis masih tersedia?" },
        answer: { en: "The free session quota is full. You can continue with Pro or Vibe Starter.", id: "Kuota sesi gratis sudah habis. Kamu bisa lanjut dengan paket Pro atau Vibe Starter." },
      },
    ],
  },
  booking: {
    label: { en: "Booking", id: "Pemesanan" },
    title: { en: "Book a session", id: "Pesan sesi" },
    description: { en: "Fill in the form and your time is confirmed within 24 hours.", id: "Isi formulir berikut, jadwalmu dikonfirmasi dalam 24 jam." },
    name: { en: "Full name", id: "Nama lengkap" },
    email: same("Email"),
    wa: same("WhatsApp"),
    plan: { en: "Plan", id: "Paket" },
    planPlaceholder: { en: "Select a plan", id: "Pilih paket" },
    slot: { en: "Pick a session slot", id: "Pilih jadwal sesi" },
    schedule: {
      en: "Sessions run every Saturday and Sunday, 13.00–15.00 WIB, starting December 2026.",
      id: "Sesi dibuka setiap Sabtu dan Minggu, pukul 13.00–15.00 WIB, mulai Desember 2026.",
    },
    pickPlanFirst: { en: "Select a plan first.", id: "Pilih paket terlebih dahulu." },
    loading: { en: "Loading available slots…", id: "Memuat jadwal…" },
    loadError: { en: "Slots could not be loaded. Refresh the page or send an email.", id: "Jadwal belum bisa dimuat. Muat ulang halaman atau kirim email." },
    empty: { en: "No slots available right now. Check back soon or send an email.", id: "Belum ada jadwal tersedia. Cek lagi nanti atau kirim email." },
    available: { en: "Available", id: "Tersedia" },
    booked: { en: "Booked", id: "Terisi" },
    goal: { en: "Your goal (optional)", id: "Tujuanmu (opsional)" },
    goalPlaceholder: { en: "Your background and what you want to achieve", id: "Latar belakangmu dan hal yang ingin dicapai" },
    pickSlot: { en: "Select a slot to continue", id: "Pilih jadwal untuk melanjutkan" },
    pickMore: { en: "Select {count} more", id: "Pilih {count} jadwal lagi" },
    confirmFree: { en: "Confirm free booking", id: "Konfirmasi sesi gratis" },
    confirmPaid: { en: "Continue to payment", id: "Lanjut ke pembayaran" },
    sending: { en: "Saving your booking…", id: "Menyimpan pesananmu…" },
    errorFree: { en: "This email has already booked a free session. Choose Pro or Vibe Starter to continue.", id: "Email ini sudah pernah memesan sesi gratis. Pilih paket Pro atau Vibe Starter untuk melanjutkan." },
    errorTaken: { en: "That slot was just booked. Please pick another one.", id: "Jadwal itu baru saja terisi. Pilih jadwal lain." },
    errorOther: { en: "The booking did not go through. Try again or send an email.", id: "Pesanan belum berhasil. Coba lagi atau kirim email." },
    redirecting: { en: "Slot secured. Opening the payment page…", id: "Jadwal sudah diamankan. Membuka halaman pembayaran…" },
    successTitle: { en: "You’re booked", id: "Sesimu sudah terpesan" },
    successText: { en: "Your slot is confirmed. The meeting link will be sent by WhatsApp or email.", id: "Jadwalmu sudah dikonfirmasi. Link meeting dikirim lewat WhatsApp atau email." },
    questions: { en: "Questions? Email", id: "Ada pertanyaan? Email ke" },
  },
  review: {
    seoTitle: { en: "Share Your Vibe Coding Experience", id: "Bagikan Pengalaman Vibe Coding" },
    link: { en: "Leave a review", id: "Tulis testimoni" },
    title: { en: "Share your experience", id: "Bagikan pengalamanmu" },
    description: { en: "How was your 1-on-1 vibe coding session?", id: "Bagaimana sesi vibe coding 1-on-1 kamu?" },
    name: { en: "Your name", id: "Nama" },
    role: { en: "Role or company (optional)", id: "Peran atau instansi (opsional)" },
    plan: { en: "Plan taken", id: "Paket yang diikuti" },
    message: { en: "Testimonial", id: "Testimoni" },
    feedback: { en: "Suggestions (optional)", id: "Saran (opsional)" },
    submit: { en: "Send testimonial", id: "Kirim testimoni" },
    sending: { en: "Sending…", id: "Mengirim…" },
    error: { en: "It could not be sent. Please try again.", id: "Belum terkirim. Silakan coba lagi." },
    thanks: { en: "Thank you", id: "Terima kasih" },
    thanksText: { en: "Your testimonial has been sent and will be reviewed before it appears.", id: "Testimonimu sudah terkirim dan akan ditinjau sebelum ditampilkan." },
    back: { en: "Back to the program", id: "Kembali ke program" },
  },
};

export type Plan = {
  id: PlanId;
  name: string;
  /** Short label in the booking form */
  option: string;
  price: string;
  originalPrice?: string;
  unit: Copy;
  summary: Copy;
  /** Number of slots the plan needs */
  slots: number;
  /** Set to true to close a plan; set back to false to reopen it */
  soldOut?: boolean;
  minutes: number;
  paymentUrl?: string;
  schedule?: Copy[];
  included: Copy[];
  excluded?: Copy[];
  cta: Copy;
  popular?: boolean;
};

const session: Copy = { en: "per session", id: "per sesi" };

export const plans: Plan[] = [
  {
    id: "fast-track",
    name: "Fast Track",
    option: "Fast Track (Rp 0)",
    soldOut: true,
    price: "Rp 0",
    unit: session,
    summary: { en: "45 minutes to meet vibe coding and decide if it is for you.", id: "45 menit untuk mengenal vibe coding dan menilai apakah cocok untukmu." },
    slots: 1,
    minutes: 45,
    included: [
      { en: "45-minute live session", id: "Sesi langsung 45 menit" },
      { en: "Project consultation", id: "Konsultasi proyek" },
      { en: "Vibe coding intro", id: "Pengenalan vibe coding" },
      { en: "Open Q&A", id: "Tanya jawab bebas" },
    ],
    excluded: [
      { en: "Session recording", id: "Rekaman sesi" },
      same("Handbook"),
    ],
    cta: { en: "Book free", id: "Pesan gratis" },
  },
  {
    id: "pro",
    name: "Pro Session",
    option: "Pro Session (Rp 199K)",
    price: "Rp 199K",
    originalPrice: "Rp 299K",
    unit: session,
    summary: { en: "A 2-hour deep dive. Come with a problem, leave with a solution.", id: "Pendalaman 2 jam. Datang membawa masalah, pulang membawa solusi." },
    slots: 1,
    minutes: 120,
    paymentUrl: "https://maretacodes.myr.id/pl/1on1-vibe-coding-pro/",
    included: [
      { en: "2-hour live session", id: "Sesi langsung 2 jam" },
      { en: "Work through your actual project", id: "Membahas proyekmu sendiri" },
      { en: "Build and ship something real together", id: "Membangun dan merilis bersama" },
      { en: "Session recording", id: "Rekaman sesi" },
      { en: "Exclusive handbook", id: "Handbook eksklusif" },
    ],
    cta: { en: "Book Pro", id: "Pesan Pro" },
    popular: true,
  },
  {
    id: "intensive",
    name: "Vibe Starter",
    option: "Vibe Starter (Rp 749K)",
    price: "Rp 749K",
    originalPrice: "Rp 999K",
    unit: { en: "for 4 sessions", id: "untuk 4 sesi" },
    summary: { en: "For complete beginners: a calm, structured path from zero to a shipped product.", id: "Untuk pemula: alur yang pelan dan terstruktur, dari nol sampai merilis produk." },
    slots: 4,
    minutes: 120,
    paymentUrl: "https://maretacodes.myr.id/pl/1on1-vibe-coding-intensif",
    schedule: [
      { en: "Intro, setup, prompting basics and Git", id: "Pengenalan, setup, dasar prompting, dan Git" },
      { en: "Building the interface", id: "Membangun tampilan" },
      { en: "Backend integration and database", id: "Integrasi backend dan database" },
      { en: "Finalize and deploy", id: "Finalisasi dan deploy" },
    ],
    included: [
      { en: "All recordings", id: "Semua rekaman sesi" },
      { en: "Full handbook and resources", id: "Handbook dan materi lengkap" },
    ],
    cta: { en: "Start Vibe Starter", id: "Mulai Vibe Starter" },
  },
];

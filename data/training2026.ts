import type { Copy } from "./content";

export type TrainingGroup = "pln" | "other";

export interface CorporateTrainingItem {
  /** Also the photo file name: public/images/photos/trainings/<id>.jpg */
  id: string;
  program: Copy;
  client: string;
  group: TrainingGroup;
  topic: Copy;
  /** Large text on the card cover, shown until a photo is added. */
  cover: [string, string?];
  offline?: boolean;
}

const same = (value: string): Copy => ({ en: value, id: value });

const productivity: Copy = { en: "Productivity", id: "Produktivitas" };

export const corporateTrainings2026: CorporateTrainingItem[] = [
  {
    id: "prolink-indonesia",
    program: same("AI for Productivity"),
    client: "Prolink Indonesia",
    group: "other",
    topic: productivity,
    cover: ["Prolink", "Indonesia"],
  },
  {
    id: "pupuk-indonesia",
    program: same("AI for Data Analytics"),
    client: "PT Pupuk Indonesia",
    group: "other",
    topic: { en: "Data analytics", id: "Analisis data" },
    cover: ["Pupuk", "Indonesia"],
  },
  {
    id: "rscm",
    program: same("AI for Administrative Work"),
    client: "RSCM",
    group: "other",
    topic: { en: "Administration", id: "Administrasi" },
    cover: ["RSCM"],
  },
  {
    id: "claude-productivity",
    program: { en: "Claude for Work Productivity", id: "Claude untuk Produktivitas Kerja" },
    client: "PLN Sulselrabar",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "Sulselrabar"],
  },
  {
    id: "pln-disjatim",
    program: same("AI for Productivity"),
    client: "PLN Disjatim",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "Disjatim"],
    offline: true,
  },
  {
    id: "pln-batam",
    program: same("AI for Productivity"),
    client: "PLN Batam",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "Batam"],
    offline: true,
  },
  {
    id: "pln-papua-papua-barat",
    program: same("AI for Productivity"),
    client: "PLN Papua dan Papua Barat",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "Papua & Papua Barat"],
  },
  {
    id: "pln-mpa",
    program: same("AI for Productivity"),
    client: "PLN Maluku dan Papua (MPA)",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "MPA"],
  },
  {
    id: "pln-mmu",
    program: same("AI for Productivity"),
    client: "PLN Maluku dan Maluku Utara (MMU)",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "MMU"],
  },
  {
    id: "pln-riau",
    program: same("AI for Productivity"),
    client: "PLN Riau",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "Riau"],
  },
  {
    id: "pln-disjatim-batch-2",
    program: same("AI for Productivity"),
    client: "PLN Disjatim, Batch 2",
    group: "pln",
    topic: productivity,
    cover: ["PLN", "Disjatim · Batch 2"],
  },
  {
    id: "pln-riau-batch-2",
    program: same("Excel with AI"),
    client: "PLN Riau, Batch 2",
    group: "pln",
    topic: same("Microsoft Excel"),
    cover: ["PLN", "Riau · Batch 2"],
  },
  {
    id: "pln-sulselrabar-batch-2",
    program: { en: "Mobile Development with Vibe Coding", id: "Mobile Development dengan Vibe Coding" },
    client: "PLN Sulselrabar, Batch 2",
    group: "pln",
    topic: { en: "Forecasting & object detection", id: "Forecasting & object detection" },
    cover: ["PLN", "Sulselrabar · Batch 2"],
  },
  {
    id: "forisa",
    program: same("AI for Productivity"),
    client: "Forisa",
    group: "other",
    topic: productivity,
    cover: ["Forisa"],
  },
];

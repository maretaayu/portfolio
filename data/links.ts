export const EMAIL = "maretacodes@gmail.com";
export const SITE_URL = "https://www.maretacodes.com";
export const CORPORATE_TRAINING_URL = "https://www.ruangguru.com/ai/corporate";
export const LINKEDIN_URL = "https://www.linkedin.com/in/mareta-ayu-handanari/";
export const INSTAGRAM_URL = "https://www.instagram.com/maretacodes";
export const STORY_POST_URL = "https://www.instagram.com/p/DeXBjg1HUXF/";
export const VIBE_CODING_PATH = "/vibe-coding";
export const TIKTOK_URL = "https://www.tiktok.com/@maretacodes";
export const EBOOK_URL =
  "https://maretacodes.myr.id/ebook/ebook-fullstack-design-development";

export function mailto(subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

import fs from "fs";
import path from "path";

/** Photo paths keyed by file name without extension, e.g. "hero" or "trainings/rscm". */
export type Photos = Record<string, string>;

const ROOT = path.join(process.cwd(), "public", "images", "photos");
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/** Server only: call from getStaticProps. Missing photos simply fall back in the UI. */
export function getPhotos(): Photos {
  const photos: Photos = {};

  for (const folder of ["", "trainings"]) {
    const directory = path.join(ROOT, folder);
    if (!fs.existsSync(directory)) continue;

    for (const file of fs.readdirSync(directory)) {
      const extension = path.extname(file);
      if (!EXTENSIONS.has(extension.toLowerCase())) continue;

      const key = path.posix.join(folder, path.basename(file, extension));
      // The version changes when the file does, so a replaced photo is not served from cache
      const version = Math.round(fs.statSync(path.join(directory, file)).mtimeMs / 1000);
      photos[key] = `${path.posix.join("/images/photos", folder, file)}?v=${version}`;
    }
  }

  return photos;
}

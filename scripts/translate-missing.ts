// Fills empty English/Chinese fields on existing resorts and accommodations.
// Never overwrites existing translations, so it is safe to run again if the
// free-tier limit is reached part-way. Run: npm run translate:missing
import "dotenv/config";

import { prisma } from "../lib/db/prisma";
import {
  resolveAccommodationTranslations,
  resolveResortTranslations,
} from "../lib/translate";

// Spaces requests out to stay under the free tier's per-minute limit.
const DELAY_MS = 6_000;
const pause = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS));

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY тохируулаагүй байна");
  }
  let incomplete = 0;

  for (const r of await prisma.resort.findMany()) {
    if (
      r.nameEn && r.nameZh && r.descriptionEn && r.descriptionZh && r.addressEn && r.addressZh
    ) {
      continue;
    }
    const data = await resolveResortTranslations(r);
    await prisma.resort.update({ where: { id: r.id }, data });
    const ok = Object.values(data).every(Boolean);
    if (!ok) incomplete += 1;
    console.log(`${ok ? "OK" : "ДУТУУ"} resort: ${r.name}`);
    await pause();
  }

  for (const a of await prisma.accommodation.findMany()) {
    const facilitiesDone =
      a.facilities.length === 0 || (a.facilitiesEn.length > 0 && a.facilitiesZh.length > 0);
    if (a.nameEn && a.nameZh && facilitiesDone) continue;

    const data = await resolveAccommodationTranslations(a);
    await prisma.accommodation.update({ where: { id: a.id }, data });
    const ok =
      !!(data.nameEn && data.nameZh) &&
      (a.facilities.length === 0 ||
        (data.facilitiesEn.length > 0 && data.facilitiesZh.length > 0));
    if (!ok) incomplete += 1;
    console.log(`${ok ? "OK" : "ДУТУУ"} accommodation: ${a.name}`);
    await pause();
  }

  if (incomplete > 0) {
    console.log(`${incomplete} бичлэг дутуу үлдлээ. Дараа дахин ажиллуулна уу.`);
    process.exitCode = 1;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

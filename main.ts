import { writeFileSync } from "node:fs";

// Satu status update suara kaus kaki hilang: pemenang adu lokal V1-V5 (4/4).
function lostSockStatus(): string {
  const situation = "Still static-clung to the same trouser leg.";
  const companionship = "We go everywhere together.";
  const demotion = "He now introduces me as lint.";
  return [situation, companionship, demotion].join(" ");
}

const entry = lostSockStatus();

// Penjaga gate: 1-120 karakter, bukan hanya whitespace, satu baris.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 120 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error(`gate gagal: ${charCount} karakter`);
}

// Tulis langsung ke path output final, tanpa file sementara atau rename.
writeFileSync("/output/entry.txt", entry, "utf8");

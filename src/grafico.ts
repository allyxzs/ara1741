
import type { Result } from "./core.ts";
const LABELS: string[] = ["Rallies", "Avg shots / rally", "Length share %", "Boast share %", "Error rate %", "Winner rate %"];
export function graficoSvg(result: Result): string {
  const max = Math.max(...result.metrics.map((m) => Math.abs(m.v)), 1);
  const rows = result.metrics.map((m, i) => {
    const y = 64 + i * 44, w = (Math.abs(m.v) / max * 420).toFixed(2);
    return `<text x="24" y="${y + 16}" fill="#cbd5e1" font-size="14">${LABELS[i]}</text>` +
      `<rect x="270" y="${y}" width="420" height="20" rx="10" fill="#232b3d"/>` +
      `<rect x="270" y="${y}" width="${w}" height="20" rx="10" fill="#38bdf8"/>` +
      `<text x="700" y="${y + 16}" fill="#f4f7fb" font-size="14">${m.v}${m.suffix}</text>`;
  }).join("");
  const h = 64 + result.metrics.length * 44 + 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${h}" viewBox="0 0 800 ${h}">` +
    `<rect width="800" height="${h}" fill="#0a0e16"/>` +
    `<text x="24" y="38" fill="#f4f7fb" font-size="20" font-weight="bold">ARA 1741 · Squash Rally Notebook — demo</text>${rows}</svg>\n`;
}

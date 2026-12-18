
import { readFileSync } from "node:fs";
import { analyze, DEMO } from "./core.ts";
import type { Result } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
import { DICIONARIOS } from "./pagina.ts";
const LABELS: string[] = ["Rallies", "Avg shots / rally", "Length share %", "Boast share %", "Error rate %", "Winner rate %"];
function show(result: Result, lang: string): void {
  const dict = (DICIONARIOS as Record<string, Record<string, string>>)[lang] ?? DICIONARIOS.en;
  console.log("ARA 1741 Squash Rally Notebook — " + dict.slogan);
  result.metrics.forEach((m, i) => console.log(`${LABELS[i]}: ${m.v}${m.suffix}`));
  console.log("verdict: " + result.verdict + " — " + dict["v_" + result.verdict]);
  console.log(dict.note);
}
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
if (!["en", "pt", "es"].includes(lang)) { console.error("--lang must be en|pt|es"); process.exit(2); }
const cmd = args.find((x) => !x.startsWith("--") && x !== lang) ?? "demo";
try {
  if (cmd === "--version" || args.includes("--version")) console.log("ara1741 1.0.0");
  else if (cmd === "demo") { console.log("demo (fictional data, 2026-12-18)"); show(analyze(DEMO as never), lang); }
  else if (cmd === "analyze") {
    const file = args[args.indexOf(cmd) + 1];
    if (!file) { console.error("usage: ara1741 analyze <file.json>"); process.exit(2); }
    show(analyze(JSON.parse(readFileSync(file, "utf-8"))), lang);
  } else if (cmd === "grafico") process.stdout.write(graficoSvg(analyze(DEMO as never)));
  else if (cmd === "serve") serve();
  else { console.error("usage: ara1741 demo|analyze <file.json>|grafico|serve|--version [--lang en|pt|es]"); process.exit(2); }
} catch (e) { console.error(String((e as Error).message ?? e)); process.exit(1); }

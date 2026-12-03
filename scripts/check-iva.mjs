// Regime de IVA isento (art. 53.º do CIVA), decisão do Luís a 03/12/2026: nenhum preço do site
// pode dizer «+ IVA», «sem IVA» ou «exclude VAT». Corre antes do build; falha se algum voltar.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const SKIP = new Set(["node_modules", ".git", "dist", "dist-ssr", "public", "scripts"]);
const walk = (d) => readdirSync(d).flatMap((f) => {
  if (SKIP.has(f)) return [];
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|mjs|html)$/.test(f) ? [p] : [];
});

const BANNED = /\+\s*(IVA|VAT)\b|Preços sem IVA|Precios sin IVA|Prices exclude VAT|preços sem IVA/;
const bad = walk(".").filter((f) => BANNED.test(readFileSync(f, "utf8")));
if (bad.length) {
  console.error(`IVA: o regime é isento (art. 53.º do CIVA), mas estes ficheiros ainda dizem «+ IVA» ou «sem IVA»:\n${bad.join("\n")}`);
  process.exit(1);
}
console.log("IVA: nenhum preço com «+ IVA» (regime isento).");

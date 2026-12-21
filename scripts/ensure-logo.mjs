// O push via conector do GitHub só aceita arquivos de texto, então os
// binários viajam versionados em base64 (.b64) e são restaurados aqui
// antes do build quando o arquivo não existe (ex.: Vercel).
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const assets = [
  "../public/images/logo-cariocas-infocel.png",
  "../public/videos/hero-exemplo.mp4",
  "../public/images/servicos/acessorios.webp",
  "../public/images/servicos/assistencia.webp",
  "../public/images/servicos/troca-tela.webp",
  "../public/images/kit-board.webp",
  "../src/app/icon.png",
  "../src/app/apple-icon.png",
  "../src/app/favicon.ico",
];

for (const rel of assets) {
  const target = new URL(rel, import.meta.url);
  const b64 = new URL(`${rel}.b64`, import.meta.url);
  if (!existsSync(target) && existsSync(b64)) {
    mkdirSync(dirname(target.pathname), { recursive: true });
    writeFileSync(target, Buffer.from(readFileSync(b64, "utf8").replace(/\s/g, ""), "base64"));
    console.log(`${rel.split("/").pop()} restaurado do .b64`);
  }
}

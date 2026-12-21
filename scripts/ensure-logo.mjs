// O push via conector do GitHub só aceita arquivos de texto, então a logo
// PNG viaja versionada em base64 (public/images/logo-cariocas-infocel.png.b64)
// e é restaurada aqui antes do build quando o PNG não existe (ex.: Vercel).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const png = new URL("../public/images/logo-cariocas-infocel.png", import.meta.url);
const b64 = new URL("../public/images/logo-cariocas-infocel.png.b64", import.meta.url);
if (!existsSync(png) && existsSync(b64)) {
  writeFileSync(png, Buffer.from(readFileSync(b64, "utf8").replace(/\s/g, ""), "base64"));
  console.log("logo-cariocas-infocel.png restaurada do .b64");
}

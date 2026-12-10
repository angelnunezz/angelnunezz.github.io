// Genera img/preview.png (1200x630), la imagen que sale al compartir el enlace.
// Uso (desde la carpeta de la web):  node herramientas/generar-preview.js
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const root = path.resolve(__dirname, "..");
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(`file://${root}/herramientas/preview.html`);
  await p.waitForLoadState("networkidle");
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(root, "img", "preview.png") });
  console.log("Generado: img/preview.png");
  await b.close();
})();

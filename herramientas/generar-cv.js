// Genera los CV en PDF (español e inglés) a partir de contenido.js.
// Uso (desde la carpeta de la web):  node herramientas/generar-cv.js
const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const root = path.resolve(__dirname, "..");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const lang of ["es", "en"]) {
    await page.goto(`file://${root}/cv/plantilla.html?lang=${lang}`);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);
    // Cuánto se sale el contenido por debajo del final de la página (en píxeles)
    const overflow = await page.evaluate(() => {
      const pageBottom = document.querySelector(".page").getBoundingClientRect().bottom;
      const lasts = [".main", ".side"].map((sel) => document.querySelector(sel).lastElementChild.getBoundingClientRect().bottom);
      return Math.ceil(Math.max(...lasts) + 20 - pageBottom);   // 20px de margen mínimo
    });
    if (overflow > 0) console.warn(`AVISO (${lang}): el contenido no cabe en una página (sobran ${overflow}px)`);
    const out = path.join(root, "cv", `CV_Angel_Nunez_Garcia_${lang.toUpperCase()}.pdf`);
    await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log("Generado:", out);
  }
  await browser.close();
})();

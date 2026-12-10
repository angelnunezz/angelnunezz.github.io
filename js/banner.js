// Banner de la portada, dibujado con código (nítido en cualquier pantalla y sin peso).
// Estilos disponibles (se elige en contenido.js -> banner):
//   "ciudad"   : distrito financiero de noche, con ventanas iluminadas
//   "ondas"    : ondas plateadas abstractas
function dibujarBanner(contenedor, estilo) {
  const W = 1200, H = 360;
  let seed = 20041013;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

  const defsComunes = `
      <linearGradient id="bn-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".6" stop-color="#0a0a0b" stop-opacity="0"/><stop offset="1" stop-color="#0a0a0b" stop-opacity=".7"/>
      </linearGradient>`;

  let defs = "", cuerpo = "", encuadre = "xMidYMax slice";

  if (estilo === "ondas") {
    encuadre = "xMidYMid slice";
    defs = `
      <linearGradient id="bn-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1c1f26"/><stop offset="1" stop-color="#0b0c0f"/>
      </linearGradient>
      <radialGradient id="bn-glow" cx=".72" cy=".35" r=".6"><stop offset="0" stop-color="#e3e6ea" stop-opacity=".18"/><stop offset="1" stop-color="#e3e6ea" stop-opacity="0"/></radialGradient>
      <linearGradient id="bn-wave" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8d929b" stop-opacity="0"/><stop offset=".35" stop-color="#c8ccd2"/><stop offset=".7" stop-color="#f4f5f7"/><stop offset="1" stop-color="#8d929b" stop-opacity=".2"/>
      </linearGradient>`;
    let ondas = "";
    for (let k = 0; k < 34; k++) {
      const base = 90 + k * 7, amp = 40 + k * 1.6, fase = k * 0.11;
      let d = "";
      for (let x = -20; x <= W + 20; x += 20) {
        const yy = base + Math.sin(x / 210 + fase) * amp * 0.6 + Math.sin(x / 95 + fase * 2) * amp * 0.18;
        d += (x === -20 ? "M" : "L") + x + "," + yy.toFixed(1) + " ";
      }
      ondas += `<path d="${d}" fill="none" stroke="url(#bn-wave)" stroke-width="1.2" opacity="${(0.12 + (k / 34) * 0.55).toFixed(2)}"/>`;
    }
    cuerpo = `<rect width="${W}" height="${H}" fill="url(#bn-bg)"/><rect width="${W}" height="${H}" fill="url(#bn-glow)"/>${ondas}`;
  } else {
    // ----- Distrito financiero de noche -----
    defs = `
      <linearGradient id="bn-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b0d12"/><stop offset=".65" stop-color="#1a1f2a"/><stop offset="1" stop-color="#2c3340"/>
      </linearGradient>
      <radialGradient id="bn-glow" cx=".6" cy="1" r=".75"><stop offset="0" stop-color="#d6dbe3" stop-opacity=".42"/><stop offset="1" stop-color="#c8ccd2" stop-opacity="0"/></radialGradient>
      <linearGradient id="bn-b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414e"/><stop offset="1" stop-color="#262b34"/></linearGradient>
      <linearGradient id="bn-b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2129"/><stop offset="1" stop-color="#121419"/></linearGradient>
      <linearGradient id="bn-shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".5" stop-color="#e3e6ea" stop-opacity=".16"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <linearGradient id="bn-b3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0f13"/><stop offset=".5" stop-color="#15181e"/><stop offset="1" stop-color="#0d0f13"/></linearGradient>`;

    let estrellas = "";
    for (let i = 0; i < 70; i++) estrellas += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * 170).toFixed(0)}" r="${(rnd() * 1.1 + 0.3).toFixed(1)}" fill="#fff" opacity="${(rnd() * 0.5 + 0.1).toFixed(2)}"/>`;

    // capa: [relleno, altura mínima, altura máxima, ancho mín, ancho máx, probabilidad de ventana encendida]
    const capas = [["url(#bn-b1)", 70, 170, 40, 90, 0.10], ["url(#bn-b2)", 90, 250, 45, 110, 0.16], ["url(#bn-b3)", 50, 150, 60, 140, 0.22]];
    let edificios = "";
    capas.forEach(([fill, hmin, hmax, wmin, wmax, luz], c) => {
      let x = -30;
      while (x < W + 30) {
        const w = wmin + rnd() * (wmax - wmin);
        // las torres más altas, en el centro-derecha (como un distrito de negocios)
        const centro = Math.exp(-Math.pow((x - W * 0.62) / 330, 2));
        const h = hmin + (hmax - hmin) * (0.35 * rnd() + 0.65 * centro * rnd() + 0.15);
        const top = H - h;
        let g = `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${fill}"/>`;
        if (c === 1 && h > 190 && rnd() > 0.4) g += `<rect x="${(x + w / 2 - 1).toFixed(0)}" y="${(top - 34).toFixed(0)}" width="2" height="34" fill="#4a5160"/><circle cx="${(x + w / 2).toFixed(0)}" cy="${(top - 35).toFixed(0)}" r="2.2" fill="#ef4f5a" opacity=".85"/>`;
        if (c === 1) g += `<rect x="${(x + w * 0.08).toFixed(0)}" y="${top.toFixed(0)}" width="${(w * 0.22).toFixed(0)}" height="${h.toFixed(0)}" fill="url(#bn-shine)"/>`;
        if (c === 1 && rnd() > 0.6) g += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="3" fill="#c8ccd2" opacity=".25"/>`;
        // ventanas
        for (let wy = top + 10; wy < H - 8; wy += 11) {
          for (let wx = x + 7; wx < x + w - 9; wx += 10) {
            if (rnd() < luz) {
              const calido = rnd() > 0.35;
              g += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="4" height="5" fill="${calido ? "#f5d9a0" : "#dfe6f0"}" opacity="${(0.35 + rnd() * 0.5).toFixed(2)}"/>`;
            }
          }
        }
        edificios += g;
        x += w + (c === 2 ? 0 : rnd() * 8);
      }
    });
    cuerpo = `<rect width="${W}" height="${H}" fill="url(#bn-sky)"/>${estrellas}<rect width="${W}" height="${H}" fill="url(#bn-glow)"/>${edificios}`;
  }

  contenedor.innerHTML = `
  <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="${encuadre}" role="img" aria-label="Banner">
    <defs>${defs}${defsComunes}</defs>
    ${cuerpo}
    <rect width="${W}" height="${H}" fill="url(#bn-fade)"/>
  </svg>`;
}

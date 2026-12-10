// Banner de la portada: un gráfico financiero dibujado con código (velas + línea de tendencia).
// Se genera siempre igual (semilla fija), se ve nítido en cualquier pantalla y no pesa nada.
function dibujarBanner(contenedor) {
  const W = 1200, H = 360;
  let seed = 20041013;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

  // Serie de precios: paseo aleatorio con tendencia alcista
  const N = 56, velas = [];
  let precio = 100;
  for (let i = 0; i < N; i++) {
    const apertura = precio;
    // Tendencia alcista clara con alguna corrección, como un buen valor a largo plazo
    const tendencia = 0.0075 + 0.006 * Math.sin(i / 7);
    precio = precio * (1 + tendencia + (rnd() - 0.5) * 0.04);
    const cierre = precio;
    velas.push({ apertura, cierre, max: Math.max(apertura, cierre) * (1 + rnd() * 0.015), min: Math.min(apertura, cierre) * (1 - rnd() * 0.015) });
  }
  const lo = Math.min(...velas.map((v) => v.min)), hi = Math.max(...velas.map((v) => v.max));
  const top = 60, bottom = H - 40;
  const y = (p) => bottom - ((p - lo) / (hi - lo)) * (bottom - top);
  const paso = (W - 24) / (N - 1), ancho = paso * 0.42;
  const X = (i) => 10 + i * paso;   // el último punto queda a 14 px del borde derecho

  // Media móvil para la línea suave
  const media = velas.map((_, i) => {
    const t = velas.slice(Math.max(0, i - 4), i + 1);
    return t.reduce((s, v) => s + v.cierre, 0) / t.length;
  });
  const pts = media.map((m, i) => [X(i), y(m)]);
  let linea = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2;
    linea += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  const area = `M0,${pts[0][1]} L${pts[0][0]},${pts[0][1]} ${linea.slice(1).replace(/^[\d.]+,[\d.]+/, "")} L${W},${pts[pts.length - 1][1]} L${W},${H} L0,${H} Z`;
  const [ux, uy] = pts[pts.length - 1];

  let rejilla = "";
  for (let gy = 40; gy < H; gy += 40) rejilla += `<line x1="0" y1="${gy}" x2="${W}" y2="${gy}"/>`;
  for (let gx = 0; gx < W; gx += 75) rejilla += `<line x1="${gx}" y1="0" x2="${gx}" y2="${H}"/>`;

  const candles = velas.map((v, i) => {
    const x = X(i), sube = v.cierre >= v.apertura;
    const c = sube ? "#2ecc71" : "#ef4f5a";
    const y1 = y(Math.max(v.apertura, v.cierre)), y2 = y(Math.min(v.apertura, v.cierre));
    return `<g fill="${c}" stroke="${c}" opacity="${0.18 + (i / N) * 0.5}">
      <line x1="${x}" y1="${y(v.max)}" x2="${x}" y2="${y(v.min)}" stroke-width="1.5"/>
      <rect x="${x - ancho / 2}" y="${y1}" width="${ancho}" height="${Math.max(2, y2 - y1)}" rx="1.5"/></g>`;
  }).join("");

  contenedor.innerHTML = `
  <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Gráfico financiero">
    <defs>
      <linearGradient id="bn-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1b1e25"/><stop offset=".55" stop-color="#101216"/><stop offset="1" stop-color="#0c1a14"/>
      </linearGradient>
      <radialGradient id="bn-glow1" cx=".15" cy=".1" r=".6"><stop offset="0" stop-color="#c8ccd2" stop-opacity=".22"/><stop offset="1" stop-color="#c8ccd2" stop-opacity="0"/></radialGradient>
      <radialGradient id="bn-glow2" cx=".9" cy=".35" r=".5"><stop offset="0" stop-color="#2ecc71" stop-opacity=".22"/><stop offset="1" stop-color="#2ecc71" stop-opacity="0"/></radialGradient>
      <linearGradient id="bn-line" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8d929b"/><stop offset=".6" stop-color="#e3e6ea"/><stop offset="1" stop-color="#5ff2a0"/>
      </linearGradient>
      <linearGradient id="bn-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5ff2a0" stop-opacity=".22"/><stop offset="1" stop-color="#5ff2a0" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="bn-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".55" stop-color="#0a0a0b" stop-opacity="0"/><stop offset="1" stop-color="#0a0a0b" stop-opacity=".75"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bn-bg)"/>
    <rect width="${W}" height="${H}" fill="url(#bn-glow1)"/>
    <rect width="${W}" height="${H}" fill="url(#bn-glow2)"/>
    <g stroke="#ffffff" stroke-opacity=".05" stroke-width="1">${rejilla}</g>
    ${candles}
    <path d="${area}" fill="url(#bn-area)"/>
    <path class="bn-trend" d="${linea}" fill="none" stroke="url(#bn-line)" stroke-width="3.5" stroke-linecap="round"/>
    <circle class="bn-pulse" cx="${ux}" cy="${uy}" r="10" fill="#5ff2a0" opacity=".25"/>
    <circle cx="${ux}" cy="${uy}" r="6" fill="#5ff2a0"/>
    <rect width="${W}" height="${H}" fill="url(#bn-fade)"/>
  </svg>`;
}

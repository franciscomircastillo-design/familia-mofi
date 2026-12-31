// Dibujos y movimiento de Lila, Lilo, Lana y Lili.
const LN = '#33211A', T = `stroke="${LN}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const caraPerro = (c) => `<g ${T}>
<path d="M60 12C82 12 93 28 93 49C93 72 80 88 60 88C40 88 27 72 27 49C27 28 38 12 60 12Z" fill="${c.cab}"/>
<path d="M55 13C56 30 52 42 45 58C36 62 35 86 60 87.5C85 86 84 62 75 58C68 42 64 30 65 13Z" fill="#fff" stroke="none"/>
<path d="M60 12C82 12 93 28 93 49C93 72 80 88 60 88C40 88 27 72 27 49C27 28 38 12 60 12Z" fill="none"/>
<path d="M39 88Q60 100 81 88L80 95Q60 107 40 95Z" fill="${c.collar}"/><circle cx="60" cy="102" r="4.6" fill="#FFD23F"/>
<g class="orejaI"><path d="M36 19C20 15 7 36 6 60C5 79 12 91 21 88C32 84 30 62 34 47C36 38 40 28 36 19Z" fill="${c.ore}"/></g>
<g class="orejaD"><path d="M84 19C100 15 113 36 114 60C115 79 108 91 99 88C88 84 90 62 86 47C84 38 80 28 84 19Z" fill="${c.ore}"/></g>
<path class="lengua" d="M54 76C54 90 66 90 66 76Z" fill="#FF8C98"/>
<path d="M60 68V73M47 73Q54 80 60 73Q66 80 73 73" fill="none"/></g>
<path d="M50 60Q60 55 70 60Q69 69 60 70Q51 69 50 60Z" fill="#2A1710"/><ellipse cx="57" cy="61.5" rx="3" ry="1.5" fill="#8A7268"/>
<g class="ojos">${[44, 76].map((x) => `<ellipse cx="${x}" cy="52" rx="6" ry="7" fill="#2A1710"/><circle cx="${x + 2}" cy="49.5" r="2.3" fill="#fff"/>`).join('')}</g>
<path d="M38 40q5-4 10-1M72 39q5-3 10 1" fill="none" stroke="${LN}" stroke-width="2.6" stroke-linecap="round"/>`;
const CG = 'M60 30C84 30 101 42 101 63C101 83 83 94 60 94C37 94 19 83 19 63C19 42 36 30 60 30Z';
const caraGata = (c) => `<g ${T}>
<g class="orejaI"><path d="M22 52C18 34 19 18 23 9C35 13 46 23 52 33Z" fill="${c.izq}"/></g><g class="orejaD"><path d="M98 52C102 34 101 18 97 9C85 13 74 23 68 33Z" fill="${c.der}"/></g>
<path d="${CG}" fill="#fff"/></g>
<path d="M58 31.3C38 31 21 42 20.3 61C20.5 68 23 73 26 76C36 77 48 74 51 64C53 54 53 42 58 31.3Z" fill="${c.izq}"/>
<path d="M64 31.3C84 32 99.5 43 99.7 62C99.7 67 98 71 96 74C86 76 74 72 70 62C67 53 70 42 64 31.3Z" fill="${c.der}"/>
<path d="M27 21C33 24 38 28 41 33L28 41C26 34 26 27 27 21ZM93 21C87 24 82 28 79 33L92 41C94 34 94 27 93 21Z" fill="#FFB9BC"/>
<g ${T} fill="none"><path d="${CG}"/><path d="M51 81Q56 87 60 80Q64 87 69 81"/><path d="M12 68L27 71M12 80L27 78M108 68L93 71M108 80L93 78" stroke-width="2"/></g>
<path d="M54.500 72Q60 70 65.500 72Q64 77.500 60 78Q56 77.500 54.500 72Z" fill="#F2808C"/>
<g class="ojos">${[41, 79].map((x) => `<ellipse cx="${x}" cy="60" rx="8" ry="8.5" fill="${c.ojo}" stroke="${LN}" stroke-width="2.4"/><ellipse cx="${x}" cy="60" rx="3.4" ry="6.6" fill="#1D1A22"/><circle cx="${x + 2}" cy="57" r="2" fill="#fff"/>`).join('')}</g>`;
const pata = (x, k, col) => `<g class="pata p${k}" style="transform-origin:${x + 6}px 90px"><rect x="${x}" y="84" width="13" height="34" rx="6.5" fill="${col}" ${T}/></g>`;
const cuerpoPerro = (c) => `<g class="cola" style="transform-origin:24px 70px"><path d="M26 72C14 66 9 52 12 38" fill="none" stroke="${LN}" stroke-width="13" stroke-linecap="round"/><path d="M26 72C14 66 9 52 12 38" fill="none" stroke="${c.lomo}" stroke-width="7.500" stroke-linecap="round"/><path d="M10.800 47L12 38" stroke="#fff" stroke-width="7.500" stroke-linecap="round"/></g>
${pata(33, 1, '#E9DFD6')}${pata(88, 2, '#E9DFD6')}
<path d="M20 78C20 62 32 58 50 59H92C106 59 112 70 110 84C108 100 96 103 82 102H42C27 102 20 94 20 78Z" fill="#fff" ${T}/>
<path d="M21.500 77C22 64 33 60.500 50 60.500H88C90 76 78 85 62 84C46 83 34 90 23.500 88C22 85 21.300 81 21.500 77Z" fill="${c.lomo}"/>
${pata(24, 2, '#fff')}${pata(79, 1, '#fff')}`;
const cuerpoGata = (c) => `<g class="cola" style="transform-origin:24px 78px"><path d="M26 80C6 76 4 54 14 40C18 33 14 27 9 26" fill="none" stroke="${LN}" stroke-width="13" stroke-linecap="round"/><path d="M26 80C6 76 4 54 14 40C18 33 14 27 9 26" fill="none" stroke="${c.izq}" stroke-width="7.500" stroke-linecap="round"/><path d="M15.500 36C17 31 13 27 9 26" fill="none" stroke="${c.der}" stroke-width="7.500" stroke-linecap="round"/></g>
${pata(33, 1, '#E4E0E2')}${pata(88, 2, '#E4E0E2')}
<path d="M20 80C20 66 32 62 50 63H92C106 63 112 72 110 85C108 99 96 102 82 101H42C27 101 20 94 20 80Z" fill="#fff" ${T}/>
<path d="M21.500 80C22 67 32 64.500 48 64.500C54 76 46 90 30 94C24 91 21.300 86 21.500 80Z" fill="${c.der}"/><path d="M54 64.500H86C84 78 62 80 54 64.500Z" fill="${c.izq}"/>
${pata(24, 2, '#fff')}${pata(79, 1, '#fff')}`;
export const MASCOTAS = {
  Lila: { perro: 1, cab: '#DDA05F', ore: '#B9743A', lomo: '#C98848', collar: '#FF6FA3' },
  Lilo: { perro: 1, cab: '#B8692F', ore: '#7C421F', lomo: '#3A2E2D', collar: '#3D7BFF' },
  Lana: { izq: '#9BA3AE', der: '#F0B98A', ojo: '#BFE08A' },
  Lili: { izq: '#2F2B33', der: '#F28A32', ojo: '#FFD75E' }
};
const cara = (n) => (MASCOTAS[n].perro ? caraPerro : caraGata)(MASCOTAS[n]);
export const svgCara = (n) => `<svg viewBox="0 0 120 112" aria-hidden="true">${`<path d="M32 114C32 92 42 86 60 86C78 86 88 92 88 114Z" fill="#fff" ${T}/>`}${cara(n)}</svg>`;
export const svgCuerpo = (n) => `<svg viewBox="0 0 150 122" aria-hidden="true">${(MASCOTAS[n].perro ? cuerpoPerro : cuerpoGata)(MASCOTAS[n])}<g class="cabeza"><g transform="translate(60 ${MASCOTAS[n].perro ? 6 : 4}) scale(.74)">${cara(n)}</g></g></svg>`;

const W = 54, H = 44;
// Pisos: #piso-alto (borde de la tarjeta de Inicio) y #piso-bajo (franja sobre el menú).
export function soltarMascotas(capa, quieto) {
  const azar = (a, b) => a + Math.random() * (b - a);
  const marco = () => capa.getBoundingClientRect();
  const piso = (id) => {
    const e = document.getElementById(id); if (!e) return null;
    const r = e.getBoundingClientRect(), m = marco();
    return { y: (id === 'piso-alto' ? r.top : r.bottom) - m.top, a: r.left - m.left + (+e.dataset.margen || 0), b: r.right - m.left };
  };
  const ms = Object.keys(MASCOTAS).map((n, i) => {
    const el = document.createElement('div');
    el.className = 'mascota'; el.dataset.nombre = n; el.innerHTML = `<div class="gira">${svgCuerpo(n)}</div><i></i>`; capa.appendChild(el);
    const m = { n, el, x: null, y: 0, vy: 0, dir: i % 2 ? 1 : -1, est: 'anda', t: azar(2, 6), casa: MASCOTAS[n].perro ? 'piso-alto' : 'piso-bajo', v: MASCOTAS[n].perro ? 26 : 19, i };
    let ini = null;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch {} const q = marco(); ini = { dx: e.clientX - q.left - m.x, dy: e.clientY - q.top - m.y, x: e.clientX, y: e.clientY, mov: false }; pon(m, 'tomada'); });
    el.addEventListener('pointermove', (e) => {
      if (!ini) return; const q = marco();
      if (Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 6) ini.mov = true;
      if (!ini.mov) return;
      m.x = Math.max(0, Math.min(q.width - W, e.clientX - q.left - ini.dx)); m.y = Math.max(H, Math.min(q.height, e.clientY - q.top - ini.dy)); pinta(m);
    });
    const fin = () => {
      if (!ini) return; const toque = !ini.mov; ini = null;
      if (toque) { m.vy = -190; el.classList.remove('amor'); void el.offsetWidth; el.classList.add('amor'); }
      else { const alto = piso('piso-alto'); m.casa = alto && m.y <= alto.y + 12 ? 'piso-alto' : 'piso-bajo'; m.vy = 0; }
      pon(m, 'cae');
    };
    el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin);
    return m;
  });
  function pon(m, e) { m.est = e; m.el.className = 'mascota ' + e + (m.el.classList.contains('amor') ? ' amor' : ''); }
  function pinta(m) { m.el.style.transform = `translate3d(${m.x.toFixed(1)}px,${(m.y - H).toFixed(1)}px,0)`; m.el.firstChild.style.transform = m.dir < 0 ? 'scaleX(-1)' : ''; }
  let antes = 0, id;
  function paso(ts) {
    id = requestAnimationFrame(paso);
    const dt = Math.min(.05, (ts - antes) / 1000 || 0); antes = ts;
    const alto = piso('piso-alto'), bajo = piso('piso-bajo');
    capa.style.visibility = bajo ? '' : 'hidden'; if (!bajo) return;
    const sigue = quieto();
    for (const m of ms) {
      const p = (m.casa === 'piso-alto' && alto) || bajo;
      if (m.x === null) { m.x = p.a + (p.b - p.a - W) * ((m.i % 2) * .6 + .15); m.y = p.y; pon(m, 'anda'); }
      if (m.est === 'tomada') continue;
      if (m.est === 'cae') {
        m.vy += 1500 * dt; m.y += m.vy * dt;
        if (m.y >= p.y && m.vy > 0) { m.y = p.y; if (m.vy > 260) m.vy *= -.32; else { m.vy = 0; pon(m, 'sienta'); m.t = azar(.6, 1.6); } }
      } else {
        m.y = p.y;
        if (sigue) { if (m.est !== 'sienta') pon(m, 'sienta'); }
        else {
          m.t -= dt;
          if (m.est === 'anda') { m.x += m.dir * m.v * dt; if (m.x <= p.a) m.dir = 1; if (m.x >= p.b - W) m.dir = -1; }
          if (m.t <= 0) {
            const r = Math.random();
            if (m.est !== 'anda' || r < .3) { pon(m, 'anda'); if (r < .4) m.dir *= -1; m.t = azar(4, 10); }
            else if (r < .8) { pon(m, 'sienta'); m.t = azar(2, 5); } else { pon(m, 'duerme'); m.t = azar(6, 11); }
          }
        }
      }
      m.x = Math.max(p.a, Math.min(p.b - W, m.x)); pinta(m);
    }
  }
  id = requestAnimationFrame(paso);
  return () => { cancelAnimationFrame(id); capa.innerHTML = ''; };
}

// Reglas del presupuesto. Sin pantalla ni red, para poder probarlas solas.
export const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const nomMes = (m) => MES[+m.slice(5) - 1];
export const May = (s) => s[0].toUpperCase() + s.slice(1);
export const mas = (m, n) => { const k = +m.slice(0, 4) * 12 + +m.slice(5) - 1 + n; return `${Math.floor(k / 12)}-${String(k % 12 + 1).padStart(2, '0')}`; };
export const plata = (n) => (n < 0 ? '-' : '') + '$' + String(Math.abs(Math.round(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const num = (s) => Number(String(s).replace(/\D/g, '').slice(0, 10)) || 0;
export const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const fechaCorta = (f) => f ? `${+f.slice(8)} ${MES[+f.slice(5, 7) - 1].slice(0, 3)}` : '';
const orden = (a, b) => (a.orden ?? 99) - (b.orden ?? 99) || a.nombre.localeCompare(b.nombre);
export const lista = (o) => Object.entries(o || {}).map(([id, v]) => ({ id, ...v })).filter((v) => !v.borrado);
export const grupos = (d) => lista(d.grupos).sort(orden);
export const activa = (p, m) => (!p.desde || p.desde <= m) && (!p.hasta || m < p.hasta);
export const base = (p, m) => { const k = Object.keys(p.montos || {}).sort(); const v = k.filter((x) => x <= m).pop() ?? k[0]; return v ? p.montos[v] || 0 : 0; };
export const idPago = (m, p) => `${m}_${p}`;
export const partidas = (d, m, g) => Object.entries(d.partidas || {}).map(([id, v]) => ({ id, ...v })).filter((p) => (!g || p.grupo === g) && (activa(p, m) || d.pagos?.[idPago(m, p.id)]?.pagada || lista(d.movs).some((x) => x.mes === m && x.partida === p.id))).sort(orden);
export const comprasTarjeta = (d, m, id) => lista(d.movs).filter((x) => x.mes === m && x.medio === 'credito' && x.tarjeta === id).reduce((a, x) => a + x.monto, 0);
export function cuenta(d, m, p) {
  const pg = d.pagos?.[idPago(m, p.id)] || {}, compras = d.grupos[p.grupo]?.tarjeta ? comprasTarjeta(d, mas(m, -1), p.id) : 0;
  return { ...p, pagada: !!pg.pagada, por: pg.por, fecha: pg.fecha, ts: pg.ts, compras, monto: pg.monto ?? base(p, m) + compras };
}
export function resumen(d, m) {
  const r = { entroCasa: 0, entroEmp: 0, salioCasa: 0, salioEmp: 0, falta: 0, listas: 0, total: 0, grupos: {}, porPartida: {} };
  for (const g of grupos(d)) {
    if (g.tipo !== 'cuentas') continue;
    const cs = partidas(d, m, g.id).map((p) => cuenta(d, m, p)), li = cs.filter((c) => c.pagada);
    const suma = (x) => x.reduce((a, c) => a + c.monto, 0);
    r.grupos[g.id] = { cuentas: cs, listas: li.length, total: cs.length, falta: suma(cs) - suma(li) };
    r.salioCasa += suma(li); r.falta += suma(cs) - suma(li); r.listas += li.length; r.total += cs.length;
  }
  for (const x of lista(d.movs)) {
    if (x.mes !== m) continue;
    const emp = d.grupos[d.partidas[x.partida]?.grupo]?.tipo === 'empresa';
    r.porPartida[x.partida] = (r.porPartida[x.partida] || 0) + x.monto;
    if (x.tipo === 'ingreso') r[emp ? 'entroEmp' : 'entroCasa'] += x.monto;
    else if (x.medio !== 'credito') r[emp ? 'salioEmp' : 'salioCasa'] += x.monto;
  }
  r.entro = r.entroCasa + r.entroEmp; r.salio = r.salioCasa + r.salioEmp; r.queda = r.entro - r.salio;
  r.porLlegar = partidas(d, m).filter((p) => p.clase === 'ingreso' && activa(p, m) && !r.porPartida[p.id]).reduce((a, p) => a + base(p, m), 0);
  return r;
}
export function movimientos(d, m) {
  const ms = lista(d.movs).filter((x) => x.mes === m).map((x) => ({ ...x, clase: 'mov', nombre: d.partidas[x.partida]?.nombre || 'Sin nombre', color: d.grupos[d.partidas[x.partida]?.grupo]?.color }));
  const ps = Object.entries(d.pagos || {}).filter(([, x]) => x.mes === m && x.pagada && d.partidas[x.partida]).map(([id, x]) => ({ id, ...x, clase: 'pago', tipo: 'gasto', nombre: d.partidas[x.partida].nombre, color: d.grupos[d.partidas[x.partida].grupo]?.color }));
  return [...ms, ...ps].sort((a, b) => (b.ts || 0) - (a.ts || 0));
}
// Cambiar el monto habitual desde un mes: no toca los meses anteriores ni lo ya pagado.
export function cambiosMonto(d, id, m, monto) {
  const out = [['partidas', id, { montos: { [m]: monto } }]];
  for (const k of Object.keys(d.partidas[id]?.montos || {})) if (k > m) out[0][2].montos[k] = monto;
  for (const [pid, x] of Object.entries(d.pagos || {})) if (x.partida === id && x.mes >= m && !x.pagada && x.monto != null) out.push(['pagos', pid, { monto: null }]);
  return out;
}
export function csv(d, anio) {
  const f = [['Mes', 'Fecha', 'Tipo', 'Categoría', 'Nombre', 'Monto', 'Quién', 'Medio', 'Nota']];
  const seg = (s) => { s = String(s ?? ''); if (/^[=+@-]/.test(s)) s = "'" + s; return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  for (let i = 1; i <= 12; i++) { const m = `${anio}-${String(i).padStart(2, '0')}`; for (const x of movimientos(d, m).reverse()) f.push([m, x.fecha, x.clase === 'pago' ? 'Cuenta pagada' : x.tipo === 'ingreso' ? 'Ingreso' : 'Gasto', d.grupos[d.partidas[x.partida]?.grupo]?.nombre, x.nombre, x.monto, x.por, x.medio, x.nota]); }
  return '\ufeff' + f.map((r) => r.map(seg).join(';')).join('\r\n');
}

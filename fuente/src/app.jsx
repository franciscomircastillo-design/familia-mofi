import { render } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import { crear, hay, COLS } from './datos.js';
import { MASCOTAS, svgCara, soltarMascotas } from './mascotas.js';
import * as K from './calculo.js';
const { plata, num, May, nomMes, mas, hoy, fechaCorta } = K;

const ICO = {
  inicio: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', cuentas: 'M4 6l1.5 1.5L8 5M4 12.500L5.500 14 8 11.500M4 19l1.500 1.500L8 18M12 6.500h8M12 13h8M12 19.500h8', anotar: 'M12 4v16M4 12h16', anio: 'M5 20v-7M12 20V5M19 20v-11', editar: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  banco: 'M4 9l8-5 8 5zM6 9v9M10 9v9M14 9v9M18 9v9M4 20h16', tarjeta: 'M3 6h18v12H3zM3 10h18M6 15h4', casa: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6', escudo: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM12 8.500v6M9 11.500h6', carro: 'M3 5h2l2.500 10h10L20 8H6M9 19.500v.01M16 19.500v.01', maleta: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', plata: 'M12 3v18M16.500 7c-1-1.500-2.500-2-4.500-2-2.500 0-4.500 1-4.500 3.300 0 4.700 9.500 2.500 9.500 7.200 0 2.300-2 3.500-5 3.500-2.300 0-4-.800-5-2.500', estrella: 'M12 4l2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z', corazon: 'M12 20C5 15 3.500 11.500 4 8.500 5 5 10 4.500 12 8.500c2-4 7-3.500 8 0 .500 3-1 6.500-8 11.500z', auto: 'M4 16v-4l2-5h12l2 5v4zM4 12h16M7 19v-3M17 19v-3', izq: 'M14.500 5L8 12l6.500 7', der: 'M9.500 5l6.500 7-6.500 7', ok: 'M5 12.500l4.600 4.600L19 7.500'
};
const COLORES = ['#FF8078', '#FF9F45', '#FFD23F', '#A6D854', '#4CCB8B', '#2CC5B4', '#5B9BFF', '#B08CFF', '#FF8CC6', '#C2A68C'];
const ICONOS = ['banco', 'tarjeta', 'casa', 'escudo', 'carro', 'auto', 'maleta', 'plata', 'corazon', 'estrella'];
const MEDIO = { debito: 'débito', credito: 'crédito', efectivo: 'efectivo' };
const Ico = ({ n, s = 21, g = 2.2 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={g} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={ICO[n] || ICO.estrella} /></svg>;
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const local = { lee: (k, d) => { try { return localStorage.getItem('mofi-' + k) ?? d; } catch { return d; } }, pon: (k, v) => { try { localStorage.setItem('mofi-' + k, v); } catch {} } };
const Cara = ({ n }) => <span class="cara" dangerouslySetInnerHTML={{ __html: svgCara(n) }} />;
const Dinero = ({ v, set, id, ...r }) => <input id={id} class="dinero" inputMode="numeric" autocomplete="off" value={v ? plata(v) : ''} placeholder="$0" onInput={(e) => { const n = num(e.target.value); e.target.value = n ? plata(n) : ''; set(n); }} {...r} />;
const Chips = ({ ops, v, set, clase = '' }) => <div class={'chips ' + clase}>{ops.map((o) => <button type="button" aria-pressed={v === o.v} style={v === o.v && o.color ? { background: o.color } : null} onClick={() => set(o.v)}>{o.t}</button>)}</div>;
const Pest = ({ ops, v, set }) => <div class="pest">{ops.map((o) => <button type="button" aria-pressed={v === o.v} style={v === o.v && o.color ? { background: o.color } : null} onClick={() => set(o.v)}>{o.t}</button>)}</div>;
function Hoja({ color, cierra, nombre, children, perros }) {
  const ref = useRef();
  useEffect(() => { const antes = document.activeElement; ref.current.focus(); const f = (e) => e.key === 'Escape' && cierra(); addEventListener('keydown', f); return () => { removeEventListener('keydown', f); antes?.focus?.(); }; }, []);
  return <div class="velo" onClick={(e) => e.target === e.currentTarget && cierra()}><div class="hoja" role="dialog" aria-modal="true" aria-label={nombre} tabIndex={-1} ref={ref} style={{ borderTopColor: color }}>
    {perros && <div class="asoman" aria-hidden="true"><Cara n="Lila" /><Cara n="Lilo" /></div>}
    <div class="hojaIn">{children}<button type="button" class="b3" onClick={cierra}>Cerrar</button></div></div></div>;
}
function Borrar({ txt, seguro, hace }) { const [s, set] = useState(false); return s ? <div class="seguro"><p>{seguro}</p><div class="dos"><button type="button" class="b2" onClick={() => set(false)}>No</button><button type="button" class="bRojo" onClick={hace}>Sí, eliminar</button></div></div> : <button type="button" class="b3 rojo" onClick={() => set(true)}>{txt}</button>; }
const Mes = ({ mes, set }) => <div class="mes"><button aria-label="Mes anterior" onClick={() => set(mas(mes, -1))}><Ico n="izq" /></button><h1>{May(nomMes(mes))} {mes.slice(0, 4)}</h1><button aria-label="Mes siguiente" onClick={() => set(mas(mes, 1))}><Ico n="der" /></button></div>;

function Inicio({ A }) {
  const { d, mes, r } = A, [todos, setT] = useState(false), ms = K.movimientos(d, mes), fin = r.queda + r.porLlegar - r.falta;
  return <div class="pag">
    <Mes mes={mes} set={A.setMes} />
    <div class="carril" id="carril" aria-hidden="true" />
    <button class="tarj hero" id="piso-alto" onClick={() => A.ir('cuentas')}>
      <span class="fila base"><span class="sua f1">Falta pagar</span><b>{r.listas} de {r.total} pagadas</b></span>
      <span class="grande">{plata(r.falta)}</span>
      {K.grupos(d).filter((g) => g.tipo === 'cuentas' && r.grupos[g.id].total).map((g) => <span class="fila cat"><span class="ico" style={{ background: g.color }}><Ico n={g.icono} /></span><span class="f1 col"><b>{g.nombre}</b><small>{r.grupos[g.id].listas} de {r.grupos[g.id].total} pagadas</small></span><b>{r.grupos[g.id].listas === r.grupos[g.id].total ? 'Listo' : plata(r.grupos[g.id].falta)}</b></span>)}
    </button>
    <div class="tarj cuadro">
      <span class="sua">Este mes</span><span class="sua d">Entró</span><span class="sua d">Salió</span>
      <span class="fila"><i style={{ background: '#FFD23F' }} />Casa</span><span class="d">{plata(r.entroCasa)}</span><span class="d">{plata(r.salioCasa)}</span>
      <span class="fila"><i style={{ background: '#5B9BFF' }} />Empresa</span><span class="d">{plata(r.entroEmp)}</span><span class="d">{plata(r.salioEmp)}</span>
      <b class="tot">Total</b><b class="tot d">{plata(r.entro)}</b><b class="tot d">{plata(r.salio)}</b>
    </div>
    <p class="nota">{r.porLlegar ? `Con los ${plata(r.porLlegar)} de ingresos que faltan por llegar y todo pagado, ` : 'Si pagan todo lo pendiente, '}{fin < 0 ? 'faltarían' : 'quedarían'} <b>{plata(Math.abs(fin))}</b>.</p>
    <h2>Movimientos de {nomMes(mes)}</h2>
    {ms.length ? <div class="tarj lista">{(todos ? ms : ms.slice(0, 6)).map((m) => <button class="fila item" onClick={() => A.abre(m.clase === 'pago' ? { t: 'pagar', id: m.partida } : { t: 'mov', id: m.id })}><i class="cuadro2" style={{ background: m.color }} /><span class="f1 col"><b>{m.nombre}</b><small>{[m.clase === 'pago' ? 'Cuenta pagada' : '', m.por, fechaCorta(m.fecha), m.medio && MEDIO[m.medio], m.nota].filter(Boolean).join(', ')}</small></span><b class={m.tipo === 'ingreso' ? 'verde' : ''}>{m.tipo === 'ingreso' ? '+' : '-'}{plata(m.monto)}</b></button>)}
      {ms.length > 6 && <button class="b3" onClick={() => setT(!todos)}>{todos ? 'Ver menos' : `Ver los ${ms.length}`}</button>}</div>
      : <div class="tarj vacio">Todavía no hay movimientos. Toca Anotar para registrar el primero.</div>}
  </div>;
}

function Cuentas({ A }) {
  const { d, mes, r } = A, [f, setF] = useState('todas');
  const ve = (c) => f === 'todas' || (f === 'pag') === c.pagada;
  return <div class="pag">
    <Mes mes={mes} set={A.setMes} />
    <Pest v={f} set={setF} ops={[{ v: 'todas', t: 'Todas' }, { v: 'pen', t: 'Por pagar' }, { v: 'pag', t: 'Pagadas' }]} />
    {K.grupos(d).map((g) => {
      if (g.tipo === 'cuentas') {
        const x = r.grupos[g.id], cs = x.cuentas.filter(ve); if (!cs.length) return null;
        return <section class="tarj grupo"><header style={{ background: g.color }}><Ico n={g.icono} /><h2>{g.nombre}</h2><b>{x.listas === x.total ? 'Todo pagado' : 'Falta ' + plata(x.falta)}</b></header>
          {cs.map((c) => <button class="fila item" onClick={() => A.abre({ t: 'pagar', id: c.id })}><span class="ruedo" style={c.pagada ? { background: g.color, borderColor: g.color } : null}>{c.pagada && <Ico n="ok" s={20} g={3.4} />}</span><span class="f1 col"><b>{c.nombre}</b><small>{c.pagada ? `Pagó ${c.por}, ${fechaCorta(c.fecha)}` : c.monto ? 'Falta pagar' : 'Falta poner el monto'}</small></span><b>{c.monto || c.pagada ? plata(c.monto) : 'Poner'}</b></button>)}</section>;
      }
      if (f !== 'todas') return null;
      const ps = K.partidas(d, mes, g.id); if (!ps.length) return null;
      const neto = ps.reduce((a, p) => a + (p.clase === 'ingreso' ? 1 : -1) * (r.porPartida[p.id] || 0), 0);
      return <section class="tarj grupo"><header style={{ background: g.color }}><Ico n={g.icono} /><h2>{g.nombre}</h2><b>{g.tipo === 'empresa' ? 'Deja ' + plata(neto) : plata(Math.abs(neto))}</b></header>
        {ps.map((p) => { const v = r.porPartida[p.id] || 0, inG = p.clase === 'ingreso'; return <button class="fila item" onClick={() => A.anota(p)}><span class="f1 col"><b>{p.nombre}</b><small>{v ? (inG ? 'Recibido' : 'Gastado') : inG ? 'Todavía no llega' : 'Sin gastos'}</small></span><b class={v ? inG ? 'pmas' : 'pmenos' : 'sua'}>{v ? (inG ? '+' : '-') + plata(v) : 'Anotar'}</b></button>; })}</section>;
    })}
  </div>;
}

function Anotar({ A }) {
  const { d, mes } = A, p0 = A.previa || {};
  const [tipo, setTipo] = useState(p0.clase === 'ingreso' ? 'ingreso' : 'gasto'), [m, setM] = useState(p0.clase === 'ingreso' ? K.base(p0, mes) : 0), [cat, setCat] = useState(p0.id || '');
  const [medio, setMedio] = useState('debito'), [tar, setTar] = useState(''), [por, setPor] = useState(A.yo), [nota, setNota] = useState('');
  const h = hoy(), [fecha, setFecha] = useState(h.slice(0, 7) === mes ? h : mes + '-01');
  const gs = d.grupos, ps = K.partidas(d, mes).filter((p) => p.clase === tipo && K.activa(p, mes));
  const tars = K.partidas(d, mes).filter((p) => gs[p.grupo]?.tarjeta && K.activa(p, mes));
  const falta = !m ? 'Escribe el monto' : !cat ? 'Elige qué fue' : tipo === 'gasto' && medio === 'credito' && !tar ? 'Elige la tarjeta' : !fecha ? 'Elige la fecha' : '';
  const guarda = () => {
    const x = { tipo, partida: cat, monto: m, por, fecha, mes: fecha.slice(0, 7), nota: nota.trim(), ts: Date.now() };
    if (tipo === 'gasto') { x.medio = medio; if (medio === 'credito') x.tarjeta = tar; }
    A.pon([['movs', nid(), x]]); A.setMes(x.mes); A.avisa(tipo === 'gasto' ? 'Gasto guardado' : 'Ingreso guardado'); A.ir('inicio');
  };
  return <div class="pag anotar">
    <h1>Anotar</h1>
    <Pest v={tipo} set={(v) => { setTipo(v); setCat(''); }} ops={[{ v: 'gasto', t: 'Gasté', color: '#FFD23F' }, { v: 'ingreso', t: 'Entró plata', color: '#7FE0AE' }]} />
    <label class="montoL"><span class="oculto">Monto</span><Dinero id="monto" v={m} set={setM} enterkeyhint="done" /></label>
    <Chips v={cat} set={setCat} ops={ps.map((p) => ({ v: p.id, t: p.nombre, color: gs[p.grupo]?.color }))} />
    {tipo === 'gasto' && <div class="campo"><span>¿Con qué pagaste?</span><Chips clase="tres" v={medio} set={setMedio} ops={[{ v: 'debito', t: 'Débito' }, { v: 'credito', t: 'Crédito' }, { v: 'efectivo', t: 'Efectivo' }]} />
      {medio === 'credito' && <><Chips v={tar} set={setTar} ops={tars.map((p) => ({ v: p.id, t: p.nombre, color: gs[p.grupo].color }))} /><small>Se suma a la cuenta de esa tarjeta en {nomMes(mas((fecha || mes).slice(0, 7), 1))}. No se descuenta ahora.</small></>}</div>}
    <div class="campo"><span>{tipo === 'gasto' ? '¿Quién gastó?' : '¿Quién recibió?'}</span><Chips clase="tres" v={por} set={setPor} ops={A.personas.map((p) => ({ v: p, t: p }))} /></div>
    <div class="dos"><label class="campo"><span>Fecha</span><input id="fecha" type="date" value={fecha} onInput={(e) => setFecha(e.target.value)} /></label><label class="campo"><span>Nota (opcional)</span><input id="nota" maxLength={60} value={nota} onInput={(e) => setNota(e.target.value)} /></label></div>
    <button class="b1" disabled={!!falta} onClick={guarda}>{falta || (tipo === 'gasto' ? 'Guardar gasto' : 'Guardar ingreso')}</button>
  </div>;
}

function Anio({ A }) {
  const { d } = A, [a, setA] = useState(+A.mes.slice(0, 4)), h = d.config['h' + a];
  const fs = K.MES.map((n, i) => { if (h) return { n, i: h.entro[i], o: h.salio[i] }; const m = `${a}-${String(i + 1).padStart(2, '0')}`, r = K.resumen(d, m); return { n, m, i: r.entro, o: r.salio }; });
  const mx = Math.max(1, ...fs.flatMap((x) => [x.i, x.o])), t = fs.reduce((s, x) => s + x.i - x.o, 0);
  return <div class="pag">
    <div class="mes"><button aria-label="Año anterior" onClick={() => setA(a - 1)}><Ico n="izq" /></button><h1>{a}</h1><button aria-label="Año siguiente" onClick={() => setA(a + 1)}><Ico n="der" /></button></div>
    <div class="ley"><span><i style={{ background: '#2FBF7A' }} />Entró</span><span><i style={{ background: '#16213E' }} />Salió</span><span class="sua">Quedó, en miles de $</span></div>
    <div class="tarj barras">{fs.map((x) => { const q = Math.round((x.i - x.o) / 1000), B = x.m ? 'button' : 'div'; return <B class="fila" onClick={x.m ? () => { A.setMes(x.m); A.ir('inicio'); } : undefined} aria-label={`${x.n}: entró ${plata(x.i)}, salió ${plata(x.o)}`}><b>{May(x.n.slice(0, 3))}</b><span class="f1 col"><i style={{ width: x.i / mx * 100 + '%', background: '#2FBF7A' }} /><i style={{ width: x.o / mx * 100 + '%', background: '#16213E' }} /></span><em class={x.i || x.o ? q < 0 ? 'pmenos' : 'pmas' : 'sua'}>{x.i || x.o ? (q > 0 ? '+' : '') + plata(q).replace('$', '') : 'Sin datos'}</em></B>; })}</div>
    <p class="nota">En {a} {t < 0 ? 'faltaron' : 'quedaron'} <b>{plata(Math.abs(t))}</b>.{h?.nota ? ' ' + h.nota : ''}</p>
  </div>;
}

function Editar({ A }) {
  const { d, mes } = A, arch = useRef(), [conf, setConf] = useState(null), [copia, setCopia] = useState('');
  const baja = async (nombre, txt, tipo) => { const b = new Blob([txt], { type: tipo }), f = new File([b], nombre, { type: tipo }); try { if (navigator.canShare?.({ files: [f] }) && /iPhone|iPad|Android/.test(navigator.userAgent)) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  const json = () => JSON.stringify({ app: 'mofi', v: 1, ...Object.fromEntries(COLS.map((c) => [c, d[c]])) });
  return <div class="pag">
    <h1>Editar</h1>
    <div class="tarj aviso"><Mes mes={mes} set={A.setMes} /><p>Los montos que cambies valen desde {nomMes(mes)} en adelante. Los meses anteriores y lo ya pagado no se tocan. Los nombres cambian en toda la app.</p></div>
    {K.grupos(d).map((g) => <section class="tarj grupo"><header style={{ background: g.color }}><Ico n={g.icono} /><h2>{g.nombre}</h2><button class="lapiz" aria-label={'Editar categoría ' + g.nombre} onClick={() => A.abre({ t: 'grupo', id: g.id })}><Ico n="editar" /></button></header>
      {K.partidas(d, mes, g.id).filter((p) => K.activa(p, mes)).map((p) => <button class="fila item" onClick={() => A.abre({ t: 'partida', id: p.id })}><span class="f1"><b>{p.nombre}</b></span>{p.clase !== 'gasto' && <b class={K.base(p, mes) ? '' : 'sua'}>{K.base(p, mes) ? plata(K.base(p, mes)) : 'Variable'}</b>}<Ico n="editar" s={18} /></button>)}
      <button class="agrega" onClick={() => A.abre({ t: 'partida', grupo: g.id })}><Ico n="anotar" s={18} />Agregar en {g.nombre}</button></section>)}
    <button class="b2" onClick={() => A.abre({ t: 'grupo' })}>Crear una categoría nueva</button>
    <h2>Ajustes</h2>
    <div class="tarj ajustes">
      <div class="campo"><span>Este teléfono lo usa</span><Chips clase="tres" v={A.yo} set={A.setYo} ops={A.personas.map((p) => ({ v: p, t: p }))} /></div>
      <label class="fila"><span class="f1"><b>Mascotas en movimiento</b></span><input id="mov" type="checkbox" class="switch" checked={A.anima} onChange={(e) => A.setAnima(e.target.checked)} /></label>
    </div>
    <div class="tarj ajustes"><b>Respaldo</b>
      {window.EN_CLAUDE ? <button class="b2" onClick={async () => { try { await navigator.clipboard.writeText(json()); setCopia('Respaldo copiado'); } catch { setCopia('No se pudo copiar'); } }}>{copia || 'Copiar respaldo'}</button>
        : <><button class="b2" onClick={() => baja(`respaldo-mofi-${hoy()}.json`, json(), 'application/json')}>Guardar respaldo</button><button class="b2" onClick={() => baja(`movimientos-${mes.slice(0, 4)}.csv`, K.csv(d, mes.slice(0, 4)), 'text/csv')}>Exportar {mes.slice(0, 4)} para Excel</button></>}
      <button class="b2" onClick={() => arch.current.click()}>Cargar un respaldo</button>
      <input ref={arch} type="file" accept=".json,application/json" hidden onChange={async (e) => { const f = e.target.files[0]; e.target.value = ''; const x = f && await leeRespaldo(f); if (f) setConf(x || 'mal'); }} />
      {conf === 'mal' && <p role="alert">Ese archivo no es un respaldo de esta app.</p>}
      {conf && conf !== 'mal' && <div class="seguro"><p>Esto reemplaza todo lo que hay ahora{A.nube ? ', en los dos teléfonos' : ''}.</p><div class="dos"><button class="b2" onClick={() => setConf(null)}>No</button><button class="bRojo" onClick={() => { A.reemplaza(conf); setConf(null); A.avisa('Respaldo cargado'); }}>Sí, reemplazar</button></div></div>}
    </div>
    <p class="nota">{A.nube ? <>Sesión: {A.sesion}. <button class="enl" onClick={A.sale}>Cerrar sesión</button></> : 'Por ahora los datos se guardan solo en este dispositivo.'}</p>
  </div>;
}
async function leeRespaldo(f) { try { const x = JSON.parse(await f.text()); if (x.app !== 'mofi' || !x.partidas || !x.grupos) return null; return Object.fromEntries(COLS.map((c) => [c, x[c] || {}])); } catch { return null; } }

function HPagar({ A, id }) {
  const { d, mes } = A, c = K.cuenta(d, mes, { id, ...d.partidas[id] }), g = d.grupos[c.grupo], [m, setM] = useState(c.monto), [por, setPor] = useState(c.por || A.yo);
  const h = hoy(), [fecha, setFecha] = useState(c.fecha || h), k = K.idPago(mes, id), b = { mes, partida: id };
  const pon = (x, t) => { A.pon([['pagos', k, { ...b, ...x }]]); A.avisa(t); A.cierra(); };
  return <Hoja color={g.color} cierra={A.cierra} nombre={c.nombre} perros>
    <div><h2>{c.nombre}</h2><p class="sua">{c.pagada ? `Pagó ${c.por}, ${fechaCorta(c.fecha)}` : 'Falta pagar'}</p></div>
    <label class="campo"><span>Monto de {nomMes(mes)}</span><Dinero id="pmonto" v={m} set={setM} /></label>
    {c.compras > 0 && <p class="nota">Incluye {plata(c.compras)} en compras anotadas en {nomMes(mas(mes, -1))}. Si el estado de cuenta dice otro monto, corrígelo aquí.</p>}
    <div class="campo"><span>¿Quién pagó?</span><Chips clase="tres" v={por} set={setPor} ops={A.personas.map((p) => ({ v: p, t: p }))} /></div>
    <label class="campo"><span>Fecha de pago</span><input id="pfecha" type="date" value={fecha} onInput={(e) => setFecha(e.target.value || h)} /></label>
    {c.pagada ? <><button class="b1" onClick={() => pon({ monto: m, por, fecha }, 'Cambios guardados')}>Guardar cambios</button><button class="b2" onClick={() => pon({ pagada: false }, 'Quedó pendiente')}>Volver a dejar pendiente</button></>
      : <><button class="b1" onClick={() => pon({ pagada: true, monto: m, por, fecha, ts: Date.now() }, c.nombre + ' pagada')}>{m ? 'Marcar como pagada' : 'Este mes no hay que pagar'}</button>{m !== c.monto && <button class="b2" onClick={() => pon({ pagada: false, monto: m }, 'Monto guardado')}>Guardar solo el monto de {nomMes(mes)}</button>}</>}
    <button class="b3" onClick={() => A.abre({ t: 'partida', id })}>Cambiar nombre o monto de todos los meses</button>
  </Hoja>;
}
function HMov({ A, id }) {
  const { d } = A, x = d.movs[id], p = d.partidas[x.partida] || {}, g = d.grupos[p.grupo] || {}, [m, setM] = useState(x.monto), [cat, setCat] = useState(x.partida), [fecha, setF] = useState(x.fecha), [nota, setN] = useState(x.nota || '');
  const [medio, setMedio] = useState(x.medio), [tar, setTar] = useState(x.tarjeta || ''), tars = K.partidas(d, x.mes).filter((q) => d.grupos[q.grupo]?.tarjeta);
  return <Hoja color={g.color} cierra={A.cierra} nombre="Editar movimiento">
    <div><h2>{p.nombre}</h2><p class="sua">{x.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} de {x.por}</p></div>
    <label class="campo"><span>Monto</span><Dinero id="mmonto" v={m} set={setM} /></label>
    <Chips v={cat} set={setCat} ops={K.partidas(d, x.mes).filter((q) => q.clase === x.tipo).map((q) => ({ v: q.id, t: q.nombre, color: d.grupos[q.grupo].color }))} />
    {x.tipo === 'gasto' && <><Chips clase="tres" v={medio} set={setMedio} ops={[{ v: 'debito', t: 'Débito' }, { v: 'credito', t: 'Crédito' }, { v: 'efectivo', t: 'Efectivo' }]} />{medio === 'credito' && <Chips v={tar} set={setTar} ops={tars.map((q) => ({ v: q.id, t: q.nombre, color: d.grupos[q.grupo].color }))} />}</>}
    <div class="dos"><label class="campo"><span>Fecha</span><input id="mfecha" type="date" value={fecha} onInput={(e) => setF(e.target.value || x.fecha)} /></label><label class="campo"><span>Nota</span><input id="mnota" maxLength={60} value={nota} onInput={(e) => setN(e.target.value)} /></label></div>
    <button class="b1" disabled={!m || (medio === 'credito' && !tar)} onClick={() => { A.pon([['movs', id, { monto: m, partida: cat, fecha, mes: fecha.slice(0, 7), nota: nota.trim(), ...(x.tipo === 'gasto' ? { medio, tarjeta: medio === 'credito' ? tar : null } : {}) }]]); A.avisa('Cambios guardados'); A.cierra(); }}>Guardar cambios</button>
    <Borrar txt="Eliminar movimiento" seguro="¿Eliminar este movimiento?" hace={() => { A.pon([['movs', id, { borrado: true }]]); A.avisa('Movimiento eliminado'); A.cierra(); }} />
  </Hoja>;
}
function HPartida({ A, id, grupo }) {
  const { d, mes } = A, p = id ? d.partidas[id] : { grupo, nombre: '', clase: d.grupos[grupo].tipo === 'cuentas' ? 'cuenta' : d.grupos[grupo].tipo === 'ingresos' ? 'ingreso' : 'gasto' };
  const [n, setN] = useState(p.nombre), [m, setM] = useState(id ? K.base(p, mes) : 0), [g, setG] = useState(p.grupo), [cl, setCl] = useState(p.clase), G = d.grupos[g];
  const afines = K.grupos(d).filter((x) => x.tipo === d.grupos[p.grupo].tipo), pg = id && d.pagos[K.idPago(mes, id)];
  const vec = K.partidas(d, mes, p.grupo).filter((x) => K.activa(x, mes)), i = vec.findIndex((x) => x.id === id);
  const mueve = (s) => { const v = [...vec]; [v[i], v[i + s]] = [v[i + s], v[i]]; A.pon(v.map((x, k) => ['partidas', x.id, { orden: k + 1 }])); };
  const guarda = () => {
    const nombre = n.trim();
    if (id) { const ops = [['partidas', id, { nombre, grupo: g }]]; if (cl !== 'gasto' && m !== K.base(p, mes)) ops.push(...K.cambiosMonto(d, id, mes, m)); A.pon(ops); }
    else A.pon([['partidas', nid(), { nombre, grupo: g, clase: cl, montos: { [mes]: m }, desde: mes, orden: vec.length + 1 }]]);
    A.avisa(id ? 'Actualizado en toda la app' : nombre + ' agregado'); A.cierra();
  };
  return <Hoja color={G.color} cierra={A.cierra} nombre={id ? 'Editar ' + p.nombre : 'Agregar'}>
    <h2>{id ? 'Editar' : 'Agregar en ' + G.nombre}</h2>
    <label class="campo"><span>Nombre</span><input id="enombre" maxLength={40} value={n} onInput={(e) => setN(e.target.value)} /></label>
    {!id && G.tipo === 'empresa' && <div class="campo"><span>¿Qué es?</span><Chips clase="tres" v={cl} set={setCl} ops={[{ v: 'ingreso', t: 'Ingreso' }, { v: 'gasto', t: 'Gasto' }]} /></div>}
    {cl !== 'gasto' && <label class="campo"><span>{cl === 'ingreso' ? 'Monto habitual' : 'Monto mensual'}, desde {nomMes(mes)}</span><Dinero id="emonto" v={m} set={setM} /><small>{pg?.pagada ? `${May(nomMes(mes))} ya está pagada con ${plata(pg.monto)}; ese pago no cambia.` : 'Déjalo en blanco si cambia todos los meses.'}</small></label>}
    {id && afines.length > 1 && <div class="campo"><span>Categoría</span><Chips v={g} set={setG} ops={afines.map((x) => ({ v: x.id, t: x.nombre, color: x.color }))} /></div>}
    {id && vec.length > 1 && <div class="dos"><button class="b2" disabled={i <= 0} onClick={() => mueve(-1)}>Subir</button><button class="b2" disabled={i >= vec.length - 1} onClick={() => mueve(1)}>Bajar</button></div>}
    <button class="b1" disabled={!n.trim()} onClick={guarda}>{id ? 'Guardar cambios' : 'Agregar'}</button>
    {id && <Borrar txt={'Eliminar ' + p.nombre} seguro={`Deja de aparecer desde ${nomMes(mes)}. Lo ya pagado y los meses anteriores se conservan.`} hace={() => { A.pon([['partidas', id, { hasta: mes }]]); A.avisa(p.nombre + ' eliminado'); A.cierra(); }} />}
  </Hoja>;
}
function HGrupo({ A, id }) {
  const { d } = A, g = id ? d.grupos[id] : { nombre: '', color: COLORES[8], icono: 'estrella', tipo: 'cuentas' }, [n, setN] = useState(g.nombre), [c, setC] = useState(g.color), [ic, setI] = useState(g.icono), [t, setT] = useState(g.tipo);
  const usada = id && Object.values(d.partidas).some((p) => p.grupo === id), fija = ['ingresos', 'empresa'].includes(g.tipo) || g.tarjeta;
  return <Hoja color={c} cierra={A.cierra} nombre="Categoría">
    <h2>{id ? 'Editar categoría' : 'Categoría nueva'}</h2>
    <label class="campo"><span>Nombre</span><input id="gnombre" maxLength={30} value={n} onInput={(e) => setN(e.target.value)} /></label>
    {!id && <div class="campo"><span>¿Cómo se usa?</span><Chips v={t} set={setT} ops={[{ v: 'cuentas', t: 'Cuentas que se pagan cada mes' }, { v: 'diario', t: 'Gastos que se van anotando' }]} /></div>}
    <div class="campo"><span>Color</span><div class="paleta">{COLORES.map((x, i) => <button aria-label={'Color ' + (i + 1)} aria-pressed={x === c} style={{ background: x }} onClick={() => setC(x)}>{x === c && <Ico n="ok" g={3.4} />}</button>)}</div></div>
    <div class="campo"><span>Ícono</span><div class="paleta">{ICONOS.map((x) => <button aria-label={'Ícono ' + x} aria-pressed={x === ic} style={{ background: x === ic ? c : '#EDF1F8' }} onClick={() => setI(x)}><Ico n={x} /></button>)}</div></div>
    <button class="b1" disabled={!n.trim()} onClick={() => { A.pon([['grupos', id || nid(), { nombre: n.trim(), color: c, icono: ic, ...(id ? {} : { tipo: t, orden: K.grupos(d).length + 1 }) }]]); A.avisa('Categoría guardada'); A.cierra(); }}>Guardar categoría</button>
    {id && !fija && (usada ? <small>Para eliminarla, primero tiene que estar sin cuentas ni gastos, también en meses anteriores.</small> : <Borrar txt="Eliminar categoría" seguro="¿Eliminar esta categoría?" hace={() => { A.pon([['grupos', id, { borrado: true }]]); A.cierra(); }} />)}
  </Hoja>;
}

function Entrar({ S }) {
  const [c, setC] = useState(''), [p, setP] = useState(''), [e, setE] = useState(''), [w, setW] = useState(false);
  return <form class="puerta" onSubmit={async (x) => { x.preventDefault(); setW(true); setE(await S.entra(c, p)); setW(false); }}>
    <div class="asoman fijo" aria-hidden="true">{Object.keys(MASCOTAS).map((n) => <Cara n={n} />)}</div><h1>Familia Mofi</h1>
    <label class="campo"><span>Correo</span><input id="correo" type="email" autocomplete="username" required value={c} onInput={(x) => setC(x.target.value)} /></label>
    <label class="campo"><span>Clave</span><input id="clave" type="password" autocomplete="current-password" required value={p} onInput={(x) => setP(x.target.value)} /></label>
    {e && <p role="alert" class="mal">{e}</p>}<button class="b1" disabled={w}>{w ? 'Entrando…' : 'Entrar'}</button></form>;
}
function Partir({ S }) {
  const a = useRef(), [mal, setMal] = useState(false);
  return <div class="puerta"><div class="asoman fijo" aria-hidden="true">{Object.keys(MASCOTAS).map((n) => <Cara n={n} />)}</div><h1>Familia Mofi</h1><p>Carga el archivo con sus datos para partir. Solo se hace una vez.</p>
    <button class="b1" onClick={() => a.current.click()}>Cargar archivo</button><input ref={a} type="file" accept=".json,application/json" hidden onChange={async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const x = await leeRespaldo(f); x ? S.reemplaza(x) : setMal(true); }} />
    {mal && <p role="alert" class="mal">Ese archivo no es un respaldo de esta app.</p>}</div>;
}
const EST = { aldia: ['#12995A', 'Al día'], enviando: ['#D98200', 'Guardando'], sinred: ['#D98200', 'Sin conexión. Lo que anotes se envía después.'] };
function App({ S, e }) {
  const ini = hoy().slice(0, 7), [tab, setTab] = useState('inicio'), [mes, setMes] = useState(ini < '2027-01' ? '2027-01' : ini), [hoja, setH] = useState(null), [previa, setPrev] = useState(null), [toast, setToast] = useState('');
  const personas = e.datos.config.general?.personas || ['Mof', 'Mofi'], [yo, setYo] = useState(local.lee('yo', '')), [anima, setAn] = useState(local.lee('anima', '1') === '1');
  const capa = useRef(), vivo = useRef(); vivo.current = !anima || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scr = useRef(), dentro = e.listo && hay(e.datos) && e.sesion !== false && !!yo;
  useEffect(() => { if (dentro) return soltarMascotas(capa.current, () => vivo.current); }, [dentro]);
  useEffect(() => { scr.current?.scrollTo(0, 0); }, [tab]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2400); return () => clearTimeout(t); }, [toast]);
  if (e.modo === 'nube' && e.sesion === false) return <Entrar S={S} />;
  if (!e.listo) return <div class="puerta"><div class="asoman fijo" aria-hidden="true"><Cara n="Lila" /><Cara n="Lilo" /></div><p role="status">{e.error || (e.sinRed ? 'La primera vez se necesita conexión para traer los datos.' : 'Abriendo…')}</p>{e.error && e.sesion && <button class="b2" onClick={S.sale}>Cerrar sesión</button>}</div>;
  if (!hay(e.datos)) return <Partir S={S} />;
  if (!yo) return <div class="puerta"><div class="asoman fijo" aria-hidden="true">{Object.keys(MASCOTAS).map((n) => <Cara n={n} />)}</div><h1>¿Quién usa este teléfono?</h1>{personas.map((p) => <button class="b1" onClick={() => { local.pon('yo', p); setYo(p); }}>{p}</button>)}</div>;
  const d = e.datos, r = K.resumen(d, mes), ir = (t) => { setPrev(null); setTab(t); };
  const A = { d, mes, setMes, r, ir, personas, yo, previa, anima, nube: e.modo === 'nube', sesion: e.sesion, pon: S.pon, reemplaza: S.reemplaza, sale: S.sale, abre: (h) => { setToast(''); setH(h); }, cierra: () => setH(null), avisa: setToast, setYo: (p) => { local.pon('yo', p); setYo(p); }, setAnima: (v) => { local.pon('anima', v ? '1' : '0'); setAn(v); }, anota: (p) => { setPrev(p); setTab('anotar'); } };
  const V = { inicio: Inicio, cuentas: Cuentas, anotar: Anotar, anio: Anio, editar: Editar }[tab], H = hoja && { pagar: HPagar, mov: HMov, partida: HPartida, grupo: HGrupo }[hoja.t], es = EST[e.estado];
  return <div class="app">
    {(e.error || (es && e.estado !== 'aldia')) && <div class="estado" role="status"><i style={{ background: e.error ? '#D6372B' : es[0] }} />{e.error || es[1]}</div>}
    <main ref={scr} inert={!!hoja}><V key={tab + (previa?.id || '')} A={A} /></main>
    {tab !== 'anotar' && <div class="piso" id="piso-bajo" data-margen={tab === 'inicio' ? 142 : 0}>{tab === 'inicio' && <span>{r.queda < 0 ? 'Falta hoy' : 'Queda hoy'}<b>{plata(Math.abs(r.queda))}</b></span>}</div>}
    <nav aria-label="Secciones" inert={!!hoja}>{[['inicio', 'Inicio'], ['cuentas', 'Cuentas'], ['anotar', 'Anotar'], ['anio', 'Año'], ['editar', 'Editar']].map(([k, t]) => <button class={k} aria-current={tab === k ? 'page' : undefined} onClick={() => ir(k)}><Ico n={k} s={23} />{t}</button>)}</nav>
    <div class={"capa" + (anima ? "" : " quietas")} ref={capa} aria-hidden="true" />
    {H && <H key={hoja.t + (hoja.id || hoja.grupo || '')} A={A} {...hoja} />}
    {toast && <div class="toast" role="status">{toast}</div>}
  </div>;
}
const raiz = document.getElementById('app');
const S = crear(window.MOFI_FIREBASE || null, (e) => render(<App S={S} e={e} />, raiz));
S.inicia();
if ('serviceWorker' in navigator && !window.EN_CLAUDE && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

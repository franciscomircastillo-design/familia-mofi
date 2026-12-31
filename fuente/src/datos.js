// Guarda en el teléfono y, si hay Firebase configurado, sincroniza entre los dos iPhone.
export const COLS = ['grupos', 'partidas', 'pagos', 'movs', 'config'];
const KEY = 'mofi-app-v1', vacio = () => Object.fromEntries(COLS.map((c) => [c, {}]));
const mezcla = (a, b) => { const r = { ...(a || {}) }; for (const [k, v] of Object.entries(b)) r[k] = v && typeof v === 'object' && !Array.isArray(v) ? mezcla(r[k], v) : v; return r; };
export function lee() { try { return { ...vacio(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return vacio(); } }
export const hay = (d) => Object.keys(d.partidas).length > 0;
export function crear(cfg, avisa) {
  const e = { modo: cfg ? 'nube' : 'local', datos: cfg ? vacio() : lee(), sesion: null, listo: !cfg, estado: 'local', error: '' };
  const emite = () => avisa({ ...e });
  if (!cfg) {
    if (!hay(e.datos) && window.SEMILLA) e.datos = { ...vacio(), ...window.SEMILLA };
    const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify(e.datos)); e.error = ''; } catch { e.error = 'Este teléfono no dejó guardar. Haz un respaldo desde Editar.'; } };
    return {
      inicia: emite,
      pon(ops) { const d = { ...e.datos }; for (const [c, id, v] of ops) d[c] = { ...d[c], [id]: mezcla(d[c][id], v) }; e.datos = d; guarda(); emite(); },
      reemplaza(n) { e.datos = { ...vacio(), ...n }; guarda(); emite(); }
    };
  }
  let F, db, auth, cortes = [];
  const ruta = (c, id) => F.doc(db, 'familias', 'mofi', c, id);
  const falla = (x) => { e.error = x?.code === 'permission-denied' ? 'Esta cuenta no tiene permiso para ver los datos. Revisa las reglas en Firebase.' : 'No se pudo sincronizar. Revisa la conexión.'; emite(); };
  const escucha = () => {
    const meta = {};
    cortes = COLS.map((c) => F.onSnapshot(F.collection(db, 'familias', 'mofi', c), { includeMetadataChanges: true }, (s) => {
      e.datos = { ...e.datos, [c]: Object.fromEntries(s.docs.map((x) => [x.id, x.data()])) };
      meta[c] = { cache: s.metadata.fromCache, pend: s.metadata.hasPendingWrites };
      const v = Object.values(meta), todos = v.length === COLS.length;
      e.listo = todos && (hay(e.datos) || v.every((x) => !x.cache)); e.sinRed = todos && !e.listo;
      e.estado = v.some((x) => x.cache) ? 'sinred' : v.some((x) => x.pend) ? 'enviando' : 'aldia'; emite();
    }, falla));
  };
  return {
    async inicia() {
      emite(); F = await import('./nube.js'); ({ db, auth } = F.conecta(cfg));
      F.onAuthStateChanged(auth, (u) => { cortes.forEach((x) => x()); cortes = []; e.sesion = u ? u.email : false; e.error = ''; if (u) escucha(); else { e.datos = vacio(); e.listo = false; } emite(); });
    },
    async entra(mail, clave) { try { await F.signInWithEmailAndPassword(auth, mail.trim(), clave); return ''; } catch (x) { return /network/.test(x.code) ? 'No hay conexión. Intenta de nuevo cuando tengas señal.' : /too-many/.test(x.code) ? 'Demasiados intentos. Espera unos minutos.' : 'El correo o la clave no coinciden.'; } },
    sale: () => F.signOut(auth),
    pon(ops) { const b = F.writeBatch(db); for (const [c, id, v] of ops) b.set(ruta(c, id), v, { merge: true }); b.commit().catch(falla); },
    reemplaza(n) {
      const ops = []; for (const c of COLS) { for (const id of Object.keys(e.datos[c])) if (!n[c]?.[id]) ops.push([c, id]); for (const [id, v] of Object.entries(n[c] || {})) ops.push([c, id, v]); }
      while (ops.length) { const b = F.writeBatch(db); for (const [c, id, v] of ops.splice(0, 400)) v ? b.set(ruta(c, id), v) : b.delete(ruta(c, id)); b.commit().catch(falla); }
    }
  };
}

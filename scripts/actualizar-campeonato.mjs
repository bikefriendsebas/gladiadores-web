// Descarga la tabla del campeonato desde Supabase y la guarda como foto en src/data/campeonato-2026.json.
// Se ejecuta a mano desde GitHub → Actions → "Actualizar campeonato desde Supabase".
// Desempate igual que la app de escritorio (compararCampeonato): total (V1+V2+V3+ajuste), V3, V2, V1, victorias de emperador.
import fs from 'node:fs';

const URL_SB = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_KEY;
const TEMPORADA = Number(process.env.TEMPORADA || 2026);
const SALIDA = `src/data/campeonato-${TEMPORADA}.json`;
if (!URL_SB || !KEY) throw new Error('Faltan SUPABASE_URL o SUPABASE_KEY');

async function todo(tabla, select) {
  const filas = [];
  for (let desde = 0; ; desde += 1000) {
    const r = await fetch(`${URL_SB}/rest/v1/${tabla}?select=${encodeURIComponent(select)}&order=id`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, Range: `${desde}-${desde + 999}`, 'Range-Unit': 'items' },
    });
    if (!r.ok) throw new Error(`${tabla}: HTTP ${r.status} ${await r.text()}`);
    const lote = await r.json();
    filas.push(...lote);
    if (lote.length < 1000) return filas;
  }
}

// Igual que initcap() de Postgres: "PÉREZ GÓMEZ" → "Pérez Gómez".
const initcap = (s) => (s ?? '').trim().toLowerCase().replace(/(^|[^\p{L}\p{N}])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
const n = (v) => Number(v ?? 0);

const categorias = await todo('categorias', 'id,nombre,modalidad');
const camp = await todo('campeonato', 'id,categoria_id,nombre,apellido,numero_moto,marca_moto,puntos_valida_1,puntos_valida_2,puntos_valida_3,ajuste_manual,victorias_emperador,actualizado_en');
if (camp.length === 0) throw new Error('La tabla campeonato llegó vacía: no se sobrescribe la foto anterior.');

const porCat = new Map(categorias.map((c) => [c.id, { id: c.id, modalidad: c.modalidad, categoria: c.nombre, pilotos: [] }]));
let actualizado = '';
for (const f of camp) {
  const c = porCat.get(f.categoria_id);
  if (!c) continue;
  const p = { nombre: initcap(f.nombre), apellido: initcap(f.apellido), numero: f.numero_moto, marca: f.marca_moto,
    v1: n(f.puntos_valida_1), v2: n(f.puntos_valida_2), v3: n(f.puntos_valida_3), ajuste: n(f.ajuste_manual), emp: n(f.victorias_emperador) };
  p.total = p.v1 + p.v2 + p.v3 + p.ajuste;
  c.pilotos.push(p);
  if ((f.actualizado_en ?? '') > actualizado) actualizado = f.actualizado_en;
}
const salida = [...porCat.values()].filter((c) => c.pilotos.length).sort((a, b) => a.id - b.id);
for (const c of salida) {
  c.pilotos.sort((a, b) => b.total - a.total || b.v3 - a.v3 || b.v2 - a.v2 || b.v1 - a.v1 || b.emp - a.emp);
  c.pilotos.forEach((p, i) => (p.pos = i + 1));
}
fs.writeFileSync(SALIDA, JSON.stringify({ temporada: TEMPORADA, fuente: 'Supabase · tabla campeonato', actualizado: actualizado.slice(0, 10), categorias: salida }, null, 1));
console.log(`${camp.length} registros, ${salida.length} categorías, corte ${actualizado.slice(0, 10)} → ${SALIDA}`);

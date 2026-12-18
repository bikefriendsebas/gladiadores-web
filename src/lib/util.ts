import { eventos, type Evento } from '../data/site';
import camp from '../data/campeonato-2026.json';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export const hoy = () => new Date().toISOString().slice(0, 10);

export function estado(e: Evento): 'proximo' | 'finalizado' | 'por-definir' {
  if (!e.inicio) return 'por-definir';
  return (e.fin ?? e.inicio) < hoy() ? 'finalizado' : 'proximo';
}

export function fechaCorta(e: Evento) {
  if (!e.inicio) return { dia: '--', mes: 'POR DEFINIR' };
  const [, m, d] = e.inicio.split('-').map(Number);
  const fin = e.fin ? Number(e.fin.split('-')[2]) : null;
  return { dia: fin ? `${d}-${fin}` : `${d}`, mes: MESES[m - 1].toUpperCase() };
}

export const eventosOrdenados = () =>
  [...eventos].sort((a, b) => (a.inicio ?? '9999').localeCompare(b.inicio ?? '9999'));

export const proximoEvento = () => eventosOrdenados().find((e) => estado(e) === 'proximo');


export type Fila = {
  pos: number; piloto: string; numero: string | null; marca: string | null;
  v1: number; v2: number; v3: number; total: number;
  corridas: number; elegible: boolean; medalla?: 1 | 2 | 3;
};
export type Categoria = { id: number; modalidad: string; categoria: string; filas: Fila[] };

// Reglas del campeonato (confirmadas por la organización, dic 2026):
// - Orden: total de puntos. Si hay empate, gana quien quedó mejor en la última válida
//   (más puntos en la V3; si ninguno la corrió, se mira la V2 y luego la V1).
// - Oro, plata y bronce solo para quien corrió al menos el 75 % del campeonato (2 de 3 válidas)
//   y una de ellas fue la final. Si no cumple, la medalla pasa al siguiente de la tabla;
//   las posiciones no cambian.
// - "Corrió" una válida = sumó puntos en ella.
export const REGLAS = { validas: 3, final: 3 as 1 | 2 | 3, minimoValidas: 2 };

export function campeonato(): { actualizado: string; categorias: Categoria[] } {
  const categorias = (camp as any).categorias
    .filter((c: any) => c.pilotos.some((p: any) => p.total > 0))
    .map((c: any) => {
      const filas: Fila[] = c.pilotos
        .filter((p: any) => p.total > 0)
        .map((p: any) => {
          const v = [p.v1, p.v2, p.v3].map((x: any) => Number(x) || 0);
          const corridas = v.filter((x) => x > 0).length;
          return {
            pos: 0,
            piloto: `${p.nombre} ${(p.apellido ?? '').trim()}`.trim(),
            numero: p.numero,
            marca: p.marca,
            v1: v[0], v2: v[1], v3: v[2], total: Number(p.total) || 0,
            corridas,
            elegible: corridas >= REGLAS.minimoValidas && v[REGLAS.final - 1] > 0,
          };
        })
        .sort((a: Fila, b: Fila) => b.total - a.total || b.v3 - a.v3 || b.v2 - a.v2 || b.v1 - a.v1);
      let medalla = 1;
      filas.forEach((f, i) => {
        f.pos = i + 1;
        if (f.elegible && medalla <= 3) f.medalla = medalla++ as 1 | 2 | 3;
      });
      return { id: c.id, modalidad: c.modalidad, categoria: c.categoria, filas };
    });
  return { actualizado: (camp as any).actualizado, categorias };
}

export const modalidadesOrden = ['Doble Propósito', 'Enduro', 'Niños en Moto', 'Pushbikes'];
export const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

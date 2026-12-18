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


export type Fila = { pos: number; piloto: string; numero: string | null; marca: string | null; v1: number; v2: number; v3: number; total: number };
export type Categoria = { id: number; modalidad: string; categoria: string; filas: Fila[] };

export function campeonato(): { actualizado: string; categorias: Categoria[] } {
  const categorias = (camp as any).categorias
    .filter((c: any) => c.pilotos.some((p: any) => p.total > 0))
    .map((c: any) => ({
      id: c.id,
      modalidad: c.modalidad,
      categoria: c.categoria,
      filas: c.pilotos
        .filter((p: any) => p.total > 0)
        .map((p: any) => {
          const ap = (p.apellido ?? '').trim();
          return {
            pos: p.pos,
            piloto: `${p.nombre} ${ap}`.trim(),
            numero: p.numero,
            marca: p.marca,
            v1: p.v1, v2: p.v2, v3: p.v3, total: p.total,
          };
        }),
    }));
  return { actualizado: (camp as any).actualizado, categorias };
}

export const modalidadesOrden = ['Doble Propósito', 'Enduro', 'Niños en Moto', 'Pushbikes'];
export const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

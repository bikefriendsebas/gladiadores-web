// Los datos del sitio viven en src/content-data/*.json y se editan desde el panel (Pages CMS, .pages.yml).
// Este archivo solo los carga y normaliza (campos vacíos del panel → undefined).
import general from '../content-data/general.json';
import mods from '../content-data/modalidades.json';
import evs from '../content-data/eventos.json';
import pats from '../content-data/patrocinadores.json';
import qs from '../content-data/quienes-somos.json';
import gal from '../content-data/galeria.json';

const vacio = <T>(v: T | '' | null | undefined): T | undefined => (v === '' || v === null ? undefined : (v as T));

export const site = {
  ...general,
  telefonoLink: '+' + (general.telefono ?? '').replace(/\D/g, ''),
  whatsapp: 'https://wa.me/' + (general.telefono ?? '').replace(/\D/g, ''),
};
export const cifras: { valor: string; texto: string }[] = general.cifras ?? [];
export const faq: { p: string; r: string }[] = general.faq ?? [];
export const modalidades: { slug: string; nombre: string; texto: string; foto: string }[] = mods.modalidades ?? [];

export type Evento = {
  slug: string;
  titulo: string;
  serie: string;
  inicio?: string;
  fin?: string;
  fechaTexto: string;
  lugar: string;
  resumen: string;
  foto: string;
  inscripcion?: string;
  documentos?: { titulo: string; url: string }[];
  validaCampeonato?: number;
  nota?: string;
};
// El panel a veces rellena una fecha vacía con la de hoy: se ignora un "fin" anterior al inicio
// o a más de 10 días de él (ningún evento dura tanto).
const finValido = (inicio?: string, fin?: string) => {
  if (!inicio || !fin) return undefined;
  const dias = (Date.parse(fin) - Date.parse(inicio)) / 86400000;
  return dias >= 0 && dias <= 10 ? fin : undefined;
};
export const eventos: Evento[] = (evs.eventos as any[]).map((e) => ({
  ...e,
  inicio: vacio(e.inicio)?.slice(0, 10),
  fin: finValido(vacio(e.inicio)?.slice(0, 10), vacio(e.fin)?.slice(0, 10)),
  inscripcion: vacio(e.inscripcion),
  nota: vacio(e.nota),
  validaCampeonato: vacio(e.validaCampeonato) ? Number(e.validaCampeonato) : undefined,
  documentos: (e.documentos ?? []).filter((d: any) => d?.url),
}));

export const quienesSomos = { titulo: qs.titulo, logo: qs.logo, parrafos: qs.parrafos as string[] };
export const pilotosDestacados: { nombre: string; foto: string }[] = qs.pilotosDestacados ?? [];
export const todosPatrocinadores: { nombre: string; logo: string; historico?: boolean }[] = pats.patrocinadores ?? [];
export const patrocinadores = todosPatrocinadores.filter((p) => !p.historico);
export const patrocinadoresHistoricos = todosPatrocinadores.filter((p) => p.historico);
export const galeria: string[] = gal.fotos ?? [];

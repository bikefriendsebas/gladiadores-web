// "Añadir a mi calendario": enlaces a Google Calendar y archivos .ics (Apple, Outlook, etc.).
import { site, type Evento } from '../data/site';

const compacta = (iso: string) => iso.replace(/-/g, '');
// En eventos de día completo el fin es exclusivo: el día siguiente al último.
const finExclusivo = (e: Evento) => {
  const d = new Date(`${e.fin ?? e.inicio}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};
const detalle = (e: Evento) =>
  `${e.resumen}\n\nMás información e inscripciones: ${new URL(`/eventos/${e.slug}/`, site.url).href}${e.nota ? `\n\n${e.nota}` : ''}`;

export function googleUrl(e: Evento) {
  if (!e.inicio) return undefined;
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Gladiadores · ${e.titulo}`,
    dates: `${compacta(e.inicio)}/${compacta(finExclusivo(e))}`,
    details: detalle(e),
    location: e.lugar,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
// Líneas de máximo 75 octetos (RFC 5545).
const plegar = (l: string) => {
  const out: string[] = [];
  let actual = '';
  for (const ch of l) {
    if (Buffer.byteLength(actual + ch) > 74) { out.push(actual); actual = ' '; }
    actual += ch;
  }
  out.push(actual);
  return out.join('\r\n');
};

function vevent(e: Evento, sello: string) {
  return [
    'BEGIN:VEVENT',
    `UID:${e.slug}@gladiadores.com.co`,
    `DTSTAMP:${sello}`,
    `DTSTART;VALUE=DATE:${compacta(e.inicio!)}`,
    `DTEND;VALUE=DATE:${compacta(finExclusivo(e))}`,
    `SUMMARY:${esc(`Gladiadores · ${e.titulo}`)}`,
    `LOCATION:${esc(e.lugar)}`,
    `DESCRIPTION:${esc(detalle(e))}`,
    `URL:${new URL(`/eventos/${e.slug}/`, site.url).href}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Gladiadores en una semana', 'TRIGGER:-P7D', 'END:VALARM',
    'END:VEVENT',
  ];
}

export function ics(evs: Evento[], nombre = 'Gladiadores') {
  const sello = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const lineas = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Gladiadores//Calendario//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(nombre)}`, 'X-WR-TIMEZONE:America/Bogota', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D',
    ...evs.filter((e) => e.inicio).flatMap((e) => vevent(e, sello)),
    'END:VCALENDAR',
  ];
  return lineas.map(plegar).join('\r\n') + '\r\n';
}

export const icsResponse = (cuerpo: string, archivo: string) =>
  new Response(cuerpo, { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="${archivo}"` } });

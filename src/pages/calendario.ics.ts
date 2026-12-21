// Calendario completo para suscribirse (webcal://gladiadores.com.co/calendario.ics).
// Si una fecha cambia en el panel, el calendario de quien se suscribió se actualiza solo.
import { eventos } from '../data/site';
import { hoy } from '../lib/util';
import { ics, icsResponse } from '../lib/agenda';

export function GET() {
  const desde = `${Number(hoy().slice(0, 4))}`;
  const evs = eventos.filter((e) => e.inicio && e.inicio >= desde);
  return icsResponse(ics(evs, 'Gladiadores · Calendario'), 'gladiadores.ics');
}

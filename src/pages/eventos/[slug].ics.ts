import { eventos, type Evento } from '../../data/site';
import { ics, icsResponse } from '../../lib/agenda';

export function getStaticPaths() {
  return eventos.filter((e) => e.inicio).map((e) => ({ params: { slug: e.slug }, props: { e } }));
}
export function GET({ props }: { props: { e: Evento } }) {
  return icsResponse(ics([props.e]), `${props.e.slug}.ics`);
}

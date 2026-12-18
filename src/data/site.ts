// Datos editables del sitio. Cambiar aquí (o desde el panel de edición más adelante)
// y el sitio se reconstruye solo.

export const site = {
  nombre: 'Gladiadores',
  url: 'https://gladiadores.com.co',
  lema: 'El evento de doble propósito más grande de Latinoamérica',
  descripcion:
    'Gladiadores es un campeonato de motociclismo off-road y on-road hecho por y para los pilotos del día a día. Doble propósito, enduro, niños en moto y pushbikes en válidas por toda Colombia.',
  email: 'operaciones.bikefriend@gmail.com',
  telefono: '+57 300 460 0085',
  telefonoLink: '+573004600085',
  whatsapp: 'https://wa.me/573004600085',
  redes: {
    instagram: 'https://www.instagram.com/gladiadoresoficial__',
    tiktok: 'https://www.tiktok.com/@gladiadoresoficial_',
    youtube: 'https://www.youtube.com/@gladiadoresoficialcol',
    facebook: 'https://www.facebook.com/GladiadoresoficialCol',
  },
  inscripcionesBiciq: 'https://biciq.com/filters?q=&search=gladiadores',
  sportity: 'https://www.sportity.com/app',
};

export const cifras = [
  // Fuente: "Tabla de cifras (histórico de espectadores y pilotos)" 2020-2026.
  // Eventos: GOR 20 + GON 6 + Adventure 1 + Motocross 1 + GOR Enduro 1. Pilotos y espectadores: GOR + GON.
  { valor: '29', texto: 'eventos Gladiadores' },
  { valor: '+10.600', texto: 'pilotos han competido' },
  { valor: '+114.000', texto: 'espectadores' },
  { valor: '~500', texto: 'pilotos por válida en 2026' },
];

export const modalidades = [
  {
    slug: 'doble-proposito',
    nombre: 'Doble Propósito',
    texto: 'Motos de calle y trocha en pistas mixtas. La modalidad que hizo grande a Gladiadores, con categorías por cilindrada y nivel.',
    foto: '/img/fotos/gor-1910.webp',
  },
  {
    slug: 'enduro',
    nombre: 'Enduro',
    texto: 'Pruebas especiales cronometradas en barro, bosque y piedra para motos de enduro.',
    foto: '/img/fotos/gor-0419.webp',
  },
  {
    slug: 'ninos-en-moto',
    nombre: 'Niños en Moto',
    texto: 'Categorías por edad y motor (2T y 4T) para la nueva generación de pilotos.',
    foto: '/img/fotos/gor-1131.webp',
  },
  {
    slug: 'pushbikes',
    nombre: 'Pushbikes',
    texto: 'Los más pequeños, en bicicletas de balance, con su propio podio.',
    foto: '/img/fotos/gor-0117.webp',
  },
];

export type Evento = {
  slug: string;
  titulo: string;
  serie: 'GOR Off-Road' | 'GOR Enduro' | 'GON On-Road';
  inicio: string | null; // AAAA-MM-DD; null = por definir
  fin?: string | null;
  fechaTexto: string;
  lugar: string;
  resumen: string;
  foto: string;
  inscripcion?: string;
  documentos?: { titulo: string; url: string }[];
  validaCampeonato?: 1 | 2 | 3;
  nota?: string;
};

export const eventos: Evento[] = [
  {
    slug: 'gor-2026-valida-1-mondonedo',
    titulo: 'Válida 1 · Mondoñedo',
    serie: 'GOR Off-Road',
    inicio: '2026-03-14',
    fin: '2026-03-15',
    fechaTexto: '14 y 15 de marzo de 2026',
    lugar: 'Mondoñedo, Cundinamarca',
    resumen:
      'Arranque de la temporada 2026 de Gladiadores Off-Road con todas sus modalidades: doble propósito, enduro, niños en moto y pushbikes.',
    foto: '/img/fotos/gor-1095.webp',
    validaCampeonato: 1,
    documentos: [{ titulo: 'Reglamento GOR 2026', url: '/docs/reglamento-gor-2026-v1.pdf' }],
  },
  {
    slug: 'gor-enduro-2026-los-laches',
    titulo: 'Gladiadores Off-Road Enduro',
    serie: 'GOR Enduro',
    inicio: '2026-05-17',
    fechaTexto: 'Domingo 17 de mayo de 2026',
    lugar: 'Los Laches, Bogotá D.C.',
    resumen:
      'El primer evento en Colombia que mezcla off-road y ciudad: la trocha y el asfalto en un mismo recorrido.',
    foto: '/img/fotos/gor-1438.webp',
    documentos: [
      { titulo: 'Reglamento particular GOR Enduro', url: '/docs/reglamento-particular-gor-enduro-2026.pdf' },
      { titulo: 'Categorías GOR Enduro', url: '/docs/categorias-gor-enduro-2026.png' },
    ],
  },
  {
    slug: 'gor-2026-valida-2-girardot',
    titulo: 'Válida 2 · Girardot',
    serie: 'GOR Off-Road',
    inicio: '2026-07-04',
    fin: '2026-07-05',
    fechaTexto: '4 y 5 de julio de 2026',
    lugar: 'Girardot, Cundinamarca',
    resumen:
      'Volvemos a Girardot, una sede con un trazado y unos saltos que ponen a más de un piloto en las nubes. Aquí se empiezan a definir las posiciones del campeonato.',
    foto: '/img/fotos/gor-4237.webp',
    validaCampeonato: 2,
  },
  {
    slug: 'gor-2026-valida-3-santa-fe',
    titulo: 'Válida 3 · Gran final · Santa Fe de Antioquia',
    serie: 'GOR Off-Road',
    inicio: '2026-10-17',
    fin: '2026-10-18',
    fechaTexto: '17 y 18 de octubre de 2026',
    lugar: 'Santa Fe de Antioquia, Antioquia',
    resumen: 'La gran final de la temporada 2026, donde se coronaron los campeones de cada categoría.',
    foto: '/img/fotos/gor-2992.webp',
    validaCampeonato: 3,
  },
];

export const quienesSomos = {
  titulo: 'Bikefriend, los organizadores',
  logo: '/img/marca/LogoBF-final-blanco.png',
  parrafos: [
    'Bikefriend nace del sueño compartido de dos hermanos apasionados por el motociclismo, en especial por el enduro. Lo que empezó como un hobby se volvió una comunidad de amantes de las motos, impulsada por paseos, recorridos y eventos para unir al gremio endurero del país.',
    'En 2018 el proyecto se formaliza como empresa con un objetivo claro: llevar el motociclismo a otro nivel, con cursos, paseos, experiencias off-road y contenido para miles de moteros.',
    'Gladiadores es el hito que marcó un antes y un después: desde 2020, 29 eventos entre Off-Road, On-Road, Enduro, Adventure y Motocross, más de 10.600 pilotos y más de 114.000 espectadores. Hoy Bikefriend también produce eventos para las grandes marcas del sector como agencia BTL.',
  ],
};

export const pilotosDestacados = [
  { nombre: 'Tatán Mejía', foto: '/img/marca/piloto-tatan1.webp' },
  { nombre: 'Charly Sinewan', foto: '/img/marca/piloto-CharlieS.webp' },
  { nombre: 'Tomás Puerta', foto: '/img/marca/piloto-tomaspuerta.webp' },
  { nombre: 'Daniel Palacio', foto: '/img/marca/piloto-DanielPalacio2.webp' },
  { nombre: 'Sebastián Vélez', foto: '/img/marca/piloto-SebastianVelez.webp' },
  { nombre: 'Daniel López', foto: '/img/marca/piloto-DANIELLOPEZ.webp' },
  { nombre: 'Pacho Álvarez', foto: '/img/marca/piloto-Pachoalvarez.webp' },
];

const p = (archivo: string, nombre: string) => ({ nombre, logo: `/img/patrocinadores/${archivo}.webp` });
export const patrocinadores = [
  p('logo-cfmoto-hzl-blanco', 'CFMOTO'), p('ktm-1', 'KTM'), p('hero', 'Hero'), p('yamaha', 'Yamaha'),
  p('honda', 'Honda'), p('suzuki', 'Suzuki'), p('bmw', 'BMW Motorrad'), p('ducati', 'Ducati'),
  p('husqvarna-logo', 'Husqvarna'), p('gasgas', 'GasGas'), p('royal-enfield', 'Royal Enfield'), p('benelli', 'Benelli'),
  p('kove', 'Kove'), p('tvs', 'TVS'), p('pulsar2', 'Pulsar'), p('boxer', 'Boxer'), p('auteco', 'Auteco'),
  p('akt-moto', 'AKT Motos'), p('sherco', 'Sherco'), p('logo_ford_singnature-blanco', 'Ford'),
  p('castrol', 'Castrol'), p('mobil', 'Mobil 1'), p('gp-extra', 'Terpel GT Extra 98'), p('metzeler', 'Metzeler'),
  p('monster2', 'Monster Energy'), p('electrolit', 'Electrolit'), p('alpinestars', 'Alpinestars'), p('acerbis', 'Acerbis'),
  p('airoh', 'Airoh'), p('bell-helmets', 'Bell Helmets'), p('fasthouse-1', 'Fasthouse'), p('spartan-helmets', 'Spartan Helmets'),
  p('inducascos', 'Inducascos'), p('adt', 'ADT Motowear'), p('muc-off', 'Muc-Off'), p('n2-suspension-work-1', 'N2 Suspension Work'),
  p('forteza', 'Forteza'), p('vitrix', 'Vitrix'), p('lgp', 'LGP'), p('magna', 'Magna'), p('grupo-uma', 'Grupo UMA'),
  p('sata', 'SATA'), p('stanley', 'Stanley'), p('f2r', 'Feria 2 Ruedas'), p('publimotos', 'Publimotos'),
  p('motos-y-accesorios-1', 'Motos & Accesorios'), p('street-brother', 'Street Brothers'),
];

export const faq = [
  { p: '¿Cómo me inscribo?', r: 'Las inscripciones se abren antes de cada válida en BICIQ (busca “Gladiadores”) y se anuncian en nuestras redes y en la app Sportity.' },
  { p: '¿Qué motos pueden participar?', r: 'Cualquier tipo de moto puede participar. Revisa el reglamento para ubicar tu categoría según tu moto y tu nivel; si tienes dudas escríbenos por WhatsApp.' },
  { p: '¿Dónde veo los resultados?', r: 'En la sección Resultados de esta página, en la app Sportity y en el banner de resultados junto a la tarima el día del evento.' },
  { p: '¿Qué implementos de seguridad necesito?', r: 'Protección de codos y torso (sirve chaqueta con protecciones), rodilleras o pantalón con protección y botas que protejan el talón en material resistente (no de tela ni punta de acero). El detalle está en el reglamento.' },
  { p: '¿Puedo llevar GoPro o intercomunicador?', r: 'La GoPro puede ir en la moto o en el cuerpo, nunca en el casco. Los intercomunicadores en el casco están prohibidos durante la carrera.' },
];

export const galeria = [
  '1095', '1910', '4237', '2992', '0599', '1875', '0419', '1438', '0117', '0335', '1811', '4472', '6865', '7524', '3671', '02447', '1591', '2203',
].map((n) => `/img/fotos/gor-${n}.webp`);

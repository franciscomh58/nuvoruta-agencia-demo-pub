import { Category, Stop, TravelRoute } from '../models';

/**
 * Datos de muestra del demo. Rutas, actividades y notas son ilustrativas;
 * no representan disponibilidad, horarios ni tiempos de traslado reales.
 */

/** Lugares para el buscador del editor. Coordenadas aproximadas del centro de cada lugar. */
export const PLACES: { name: string; lat: number; lng: number }[] = [
  { name: 'Ciudad de México', lat: 19.4326, lng: -99.1332 },
  { name: 'Mérida', lat: 20.9674, lng: -89.5926 },
  { name: 'Izamal', lat: 20.9312, lng: -89.0177 },
  { name: 'Valladolid', lat: 20.6896, lng: -88.2017 },
  { name: 'Chichén Itzá', lat: 20.6843, lng: -88.5678 },
  { name: 'Tulum', lat: 20.2114, lng: -87.4654 },
  { name: 'Bacalar', lat: 18.6813, lng: -88.3936 },
  { name: 'Holbox', lat: 21.5211, lng: -87.3793 },
  { name: 'Campeche', lat: 19.8301, lng: -90.5349 },
  { name: 'Uxmal', lat: 20.3594, lng: -89.7714 },
  { name: 'Cancún', lat: 21.1619, lng: -86.8515 },
  { name: 'Oaxaca de Juárez', lat: 17.0732, lng: -96.7266 },
  { name: 'Monte Albán', lat: 17.0437, lng: -96.7676 },
  { name: 'Hierve el Agua', lat: 16.8656, lng: -96.276 },
  { name: 'Mitla', lat: 16.9272, lng: -96.3592 },
  { name: 'Santiago Matatlán', lat: 16.864, lng: -96.3836 },
  { name: 'Puerto Escondido', lat: 15.872, lng: -97.0767 },
  { name: 'Mazunte', lat: 15.6667, lng: -96.5536 },
  { name: 'Huatulco', lat: 15.7683, lng: -96.1356 },
  { name: 'Los Mochis', lat: 25.7905, lng: -108.9859 },
  { name: 'El Fuerte', lat: 26.4213, lng: -108.6198 },
  { name: 'Divisadero', lat: 27.534, lng: -107.826 },
  { name: 'Creel', lat: 27.7522, lng: -107.6347 },
  { name: 'Chihuahua', lat: 28.633, lng: -106.0691 },
  { name: 'La Paz', lat: 24.1426, lng: -110.3128 },
  { name: 'Balandra', lat: 24.3223, lng: -110.325 },
  { name: 'Todos Santos', lat: 23.4464, lng: -110.2265 },
  { name: 'Cabo Pulmo', lat: 23.4378, lng: -109.4283 },
  { name: 'San José del Cabo', lat: 23.061, lng: -109.6977 },
  { name: 'Loreto', lat: 26.012, lng: -111.3482 },
  { name: 'Querétaro', lat: 20.5888, lng: -100.3899 },
  { name: 'Bernal', lat: 20.7417, lng: -99.9414 },
  { name: 'San Miguel de Allende', lat: 20.9144, lng: -100.7452 },
  { name: 'Dolores Hidalgo', lat: 21.1561, lng: -100.9325 },
  { name: 'Guanajuato', lat: 21.019, lng: -101.2574 },
  { name: 'San Cristóbal de las Casas', lat: 16.737, lng: -92.6376 },
  { name: 'Cañón del Sumidero', lat: 16.7075, lng: -93.0128 },
  { name: 'Cascadas de Agua Azul', lat: 17.2578, lng: -92.1153 },
  { name: 'Palenque', lat: 17.484, lng: -92.0463 },
  { name: 'Lagunas de Montebello', lat: 16.11, lng: -91.68 },
  { name: 'Puebla', lat: 19.0414, lng: -98.2063 },
  { name: 'Guadalajara', lat: 20.6597, lng: -103.3496 },
  { name: 'Tequila', lat: 20.8826, lng: -103.8366 },
  { name: 'Puerto Vallarta', lat: 20.6534, lng: -105.2253 },
  { name: 'Morelia', lat: 19.706, lng: -101.195 },
  { name: 'Pátzcuaro', lat: 19.516, lng: -101.609 },
  { name: 'Taxco', lat: 18.5566, lng: -99.605 },
  { name: 'Real de Catorce', lat: 23.689, lng: -100.887 },
  { name: 'Veracruz', lat: 19.1738, lng: -96.1342 },
];

let n = 0;
function stop(
  name: string,
  day: number,
  category: Category,
  activity: string,
  notes: string,
  transport = '',
  photo?: string,
): Stop {
  const place = PLACES.find((p) => p.name === name)!;
  return { id: `s${++n}`, name, lat: place.lat, lng: place.lng, day, category, activity, notes, transport, duration: '', photo };
}

export const SEED_ROUTES: TravelRoute[] = [
  {
    id: 'sabores-y-playas-del-sureste',
    title: 'Sabores y playas del sureste',
    summary:
      'De la capital a la península de Yucatán: cocina yucateca en Mérida, historia y cenotes en Valladolid, y el Caribe frente a las ruinas de Tulum.',
    style: 'gastronomia',
    cover: 'cenote', // el hero de la home ya es Tulum
    gallery: ['merida', 'cochinita', 'valladolid', 'cenote', 'tulum'],
    status: 'publicado',
    updatedAt: '2026-11-10T16:00:00.000Z',
    stops: [
      stop('Ciudad de México', 1, 'cultura', 'Punto de partida en el Centro Histórico', 'Un paseo por la Alameda y el Palacio de Bellas Artes antes de volar al sureste.', '', 'cdmx'),
      stop('Mérida', 2, 'gastronomia', 'Ruta de cocina yucateca', 'Cochinita pibil, panuchos y sopa de lima entre mercados y casonas del Paseo de Montejo.', 'Vuelo', 'cochinita'),
      stop('Valladolid', 4, 'cultura', 'Explora Valladolid', 'Calles de colores, el convento de San Bernardino y un chapuzón en el cenote Zací.', 'Carretera', 'valladolid'),
      stop('Tulum', 5, 'playa', 'Ruinas frente al Caribe', 'Mañana en la zona arqueológica y tarde libre de playa.', 'Carretera', 'tulum'),
    ],
  },
  {
    id: 'oaxaca-valles-y-mezcal',
    title: 'Oaxaca: valles y mezcal',
    summary:
      'Cuatro días entre mercados, zonas arqueológicas zapotecas y pozas de agua mineral, con una parada en la capital mundial del mezcal.',
    style: 'cultura',
    cover: 'hierve',
    gallery: ['oaxaca', 'mercado', 'montealban', 'hierve'],
    status: 'publicado',
    updatedAt: '2026-11-08T16:00:00.000Z',
    stops: [
      stop('Oaxaca de Juárez', 1, 'gastronomia', 'Mercados y centro histórico', 'Tlayudas, mole y chocolate en los mercados; atardecer frente a Santo Domingo.', '', 'oaxaca'),
      stop('Monte Albán', 2, 'cultura', 'Ciudad zapoteca en la cima', 'Recorrido por la Gran Plaza con vista a los Valles Centrales.', 'Carretera', 'montealban'),
      stop('Mitla', 3, 'cultura', 'Grecas de piedra', 'Mosaicos geométricos únicos en Mesoamérica.', 'Carretera'),
      stop('Hierve el Agua', 3, 'naturaleza', 'Pozas y cascadas petrificadas', 'Caminata corta hasta los miradores y baño en las pozas.', 'Carretera', 'hierve'),
      stop('Santiago Matatlán', 4, 'gastronomia', 'Visita a un palenque de mezcal', 'Del agave a la copa: horno, molienda y destilación artesanal.', 'Carretera'),
    ],
  },
  {
    id: 'barrancas-del-cobre-en-tren',
    title: 'Barrancas del Cobre en tren',
    summary:
      'Del Pacífico a la Sierra Tarahumara siguiendo la vía del tren: pueblos coloniales, miradores sobre los cañones y bosques de pino.',
    style: 'aventura',
    cover: 'barrancas',
    gallery: ['barrancas', 'chepe', 'barrancas2', 'creel'],
    status: 'publicado',
    updatedAt: '2026-11-06T16:00:00.000Z',
    stops: [
      stop('Los Mochis', 1, 'hospedaje', 'Llegada y descanso', 'Noche previa para abordar el tren temprano.', ''),
      stop('El Fuerte', 2, 'cultura', 'Pueblo colonial junto al río', 'Caminata por el centro y la ribera del río Fuerte.', 'Tren'),
      stop('Divisadero', 3, 'aventura', 'Miradores sobre los cañones', 'Senderos al borde de la barranca y vistas de tres cañones.', 'Tren', 'chepe'),
      stop('Creel', 4, 'naturaleza', 'Valles y lago de la sierra', 'Formaciones de roca, bosque de pino y comunidades rarámuri.', 'Tren', 'creel'),
      stop('Chihuahua', 6, 'cultura', 'Cierre en la capital', 'Centro histórico y museos antes del regreso.', 'Carretera'),
    ],
  },
  {
    id: 'baja-sur-desierto-y-mar',
    title: 'Baja Sur: desierto y mar',
    summary:
      'Bahías de agua transparente, un pueblo de artistas junto al Pacífico y un arrecife vivo en el mar de Cortés.',
    style: 'playa',
    cover: 'balandra',
    gallery: ['balandra', 'hongo', 'lapaz', 'todossantos', 'cabopulmo'],
    status: 'publicado',
    updatedAt: '2026-11-04T16:00:00.000Z',
    stops: [
      stop('La Paz', 1, 'gastronomia', 'Malecón y mariscos', 'Atardecer en el malecón y cena de almeja chocolata.', '', 'lapaz'),
      stop('Balandra', 2, 'playa', 'Bahía de agua poco profunda', 'Kayak, caminata al mirador y la roca del hongo.', 'Carretera', 'hongo'),
      stop('Todos Santos', 3, 'cultura', 'Pueblo de galerías', 'Calles de adobe, galerías y playas de oleaje abierto.', 'Carretera', 'todossantos'),
      stop('Cabo Pulmo', 4, 'naturaleza', 'Snorkel en el arrecife', 'Parque nacional marino con cardúmenes y arrecife de coral.', 'Carretera', 'cabopulmo'),
      stop('San José del Cabo', 5, 'hospedaje', 'Cierre junto al estero', 'Centro histórico tranquilo y última noche.', 'Carretera'),
    ],
  },
  {
    id: 'ciudades-del-bajio',
    title: 'Ciudades del Bajío',
    summary:
      'Tres ciudades virreinales conectadas por carretera: acueductos, parroquias de cantera rosa y callejones de colores.',
    style: 'cultura',
    cover: 'guanajuato',
    gallery: ['queretaro', 'sanmiguel', 'guanajuato'],
    status: 'publicado',
    updatedAt: '2026-11-02T16:00:00.000Z',
    stops: [
      stop('Querétaro', 1, 'cultura', 'Centro histórico y acueducto', 'Andadores, plazas y los arcos al atardecer.', '', 'queretaro'),
      stop('San Miguel de Allende', 2, 'cultura', 'Parroquia y miradores', 'Calles empedradas, talleres de artesanos y vista desde el mirador.', 'Carretera', 'sanmiguel'),
      stop('Guanajuato', 3, 'cultura', 'Callejones y túneles', 'Funicular al Pípila, mercado Hidalgo y callejoneada nocturna.', 'Carretera', 'guanajuato'),
    ],
  },
  {
    id: 'chiapas-selva-y-cascadas',
    title: 'Chiapas: selva y cascadas',
    summary:
      'De los Altos a la selva: un cañón navegable, cascadas de agua turquesa y una ciudad maya entre la vegetación.',
    style: 'naturaleza',
    cover: 'aguaazul',
    gallery: ['sancristobal', 'sumidero', 'aguaazul', 'palenque'],
    status: 'publicado',
    updatedAt: '2026-10-30T16:00:00.000Z',
    stops: [
      stop('San Cristóbal de las Casas', 1, 'cultura', 'Andadores y mercados', 'Café de altura, textiles y arquitectura colonial.', '', 'sancristobal'),
      stop('Cañón del Sumidero', 2, 'aventura', 'Recorrido en lancha', 'Paredes de roca de gran altura a lo largo del río Grijalva.', 'Carretera', 'sumidero'),
      stop('Cascadas de Agua Azul', 4, 'naturaleza', 'Pozas entre la selva', 'Senderos junto al río y miradores sobre las caídas de agua.', 'Carretera', 'aguaazul'),
      stop('Palenque', 5, 'cultura', 'Ciudad maya en la selva', 'Templo de las Inscripciones, el Palacio y sendero en la selva.', 'Carretera', 'palenque'),
    ],
  },
  {
    id: 'pueblos-del-mayab',
    title: 'Pueblos del Mayab',
    summary: '',
    style: 'cultura',
    cover: 'merida',
    gallery: ['merida'],
    status: 'borrador',
    updatedAt: '2026-11-12T16:00:00.000Z',
    stops: [
      stop('Mérida', 1, 'cultura', 'Paseo de Montejo', 'Casonas y museos del paseo.', '', 'merida'),
      stop('Izamal', 2, 'cultura', '', '', 'Carretera'),
    ],
  },
];

/** Foto sugerida al agregar un destino conocido desde el buscador del editor. */
export const PLACE_PHOTOS: Record<string, string> = {
  'Ciudad de México': 'cdmx', Mérida: 'merida', Valladolid: 'valladolid', Tulum: 'tulum',
  'Oaxaca de Juárez': 'oaxaca', 'Monte Albán': 'montealban', 'Hierve el Agua': 'hierve',
  Divisadero: 'chepe', Creel: 'creel', 'La Paz': 'lapaz', Balandra: 'balandra',
  'Todos Santos': 'todossantos', 'Cabo Pulmo': 'cabopulmo', Querétaro: 'queretaro',
  'San Miguel de Allende': 'sanmiguel', Guanajuato: 'guanajuato',
  'San Cristóbal de las Casas': 'sancristobal', 'Cañón del Sumidero': 'sumidero',
  'Cascadas de Agua Azul': 'aguaazul', Palenque: 'palenque',
};

/** Regiones para agrupar destinos en la home y buscar por región en el explorador. */
export const REGIONS: Record<string, string[]> = {
  'Península de Yucatán': ['Mérida', 'Izamal', 'Valladolid', 'Chichén Itzá', 'Tulum', 'Bacalar', 'Holbox', 'Campeche', 'Uxmal', 'Cancún'],
  Oaxaca: ['Oaxaca de Juárez', 'Monte Albán', 'Hierve el Agua', 'Mitla', 'Santiago Matatlán', 'Puerto Escondido', 'Mazunte', 'Huatulco'],
  Chiapas: ['San Cristóbal de las Casas', 'Cañón del Sumidero', 'Cascadas de Agua Azul', 'Palenque', 'Lagunas de Montebello'],
  'Baja California Sur': ['La Paz', 'Balandra', 'Todos Santos', 'Cabo Pulmo', 'San José del Cabo', 'Loreto'],
  'Sierra Tarahumara': ['Los Mochis', 'El Fuerte', 'Divisadero', 'Creel', 'Chihuahua'],
  'Centro y Bajío': ['Ciudad de México', 'Querétaro', 'Bernal', 'San Miguel de Allende', 'Dolores Hidalgo', 'Guanajuato', 'Puebla', 'Taxco', 'Morelia', 'Pátzcuaro'],
  Occidente: ['Guadalajara', 'Tequila', 'Puerto Vallarta', 'Real de Catorce'],
  Golfo: ['Veracruz'],
};

/** Región de un destino; las paradas colocadas a mano en el mapa no tienen. */
export const regionOf = (name: string) => Object.keys(REGIONS).find((r) => REGIONS[r].includes(name)) ?? '';

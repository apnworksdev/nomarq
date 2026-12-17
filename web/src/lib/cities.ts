/**
 * Well-known cities offered as suggestions in the lead form's city field.
 * Only a shortcut: any typed city is accepted, so this list never has to be complete.
 */

type CountryName = { en: string; es: string };

const COUNTRIES = {
  AD: { en: 'Andorra', es: 'Andorra' },
  AE: { en: 'United Arab Emirates', es: 'Emiratos Árabes Unidos' },
  AR: { en: 'Argentina', es: 'Argentina' },
  AT: { en: 'Austria', es: 'Austria' },
  AU: { en: 'Australia', es: 'Australia' },
  BE: { en: 'Belgium', es: 'Bélgica' },
  BR: { en: 'Brazil', es: 'Brasil' },
  CA: { en: 'Canada', es: 'Canadá' },
  CH: { en: 'Switzerland', es: 'Suiza' },
  CL: { en: 'Chile', es: 'Chile' },
  CN: { en: 'China', es: 'China' },
  CO: { en: 'Colombia', es: 'Colombia' },
  CR: { en: 'Costa Rica', es: 'Costa Rica' },
  CZ: { en: 'Czech Republic', es: 'República Checa' },
  DE: { en: 'Germany', es: 'Alemania' },
  DK: { en: 'Denmark', es: 'Dinamarca' },
  DO: { en: 'Dominican Republic', es: 'República Dominicana' },
  EC: { en: 'Ecuador', es: 'Ecuador' },
  EG: { en: 'Egypt', es: 'Egipto' },
  ES: { en: 'Spain', es: 'España' },
  FI: { en: 'Finland', es: 'Finlandia' },
  FR: { en: 'France', es: 'Francia' },
  GB: { en: 'United Kingdom', es: 'Reino Unido' },
  GR: { en: 'Greece', es: 'Grecia' },
  GT: { en: 'Guatemala', es: 'Guatemala' },
  HK: { en: 'Hong Kong', es: 'Hong Kong' },
  HU: { en: 'Hungary', es: 'Hungría' },
  IE: { en: 'Ireland', es: 'Irlanda' },
  IL: { en: 'Israel', es: 'Israel' },
  IN: { en: 'India', es: 'India' },
  IT: { en: 'Italy', es: 'Italia' },
  JP: { en: 'Japan', es: 'Japón' },
  KR: { en: 'South Korea', es: 'Corea del Sur' },
  LU: { en: 'Luxembourg', es: 'Luxemburgo' },
  MA: { en: 'Morocco', es: 'Marruecos' },
  MC: { en: 'Monaco', es: 'Mónaco' },
  MT: { en: 'Malta', es: 'Malta' },
  MX: { en: 'Mexico', es: 'México' },
  NL: { en: 'Netherlands', es: 'Países Bajos' },
  NO: { en: 'Norway', es: 'Noruega' },
  NZ: { en: 'New Zealand', es: 'Nueva Zelanda' },
  PA: { en: 'Panama', es: 'Panamá' },
  PE: { en: 'Peru', es: 'Perú' },
  PL: { en: 'Poland', es: 'Polonia' },
  PT: { en: 'Portugal', es: 'Portugal' },
  QA: { en: 'Qatar', es: 'Catar' },
  RO: { en: 'Romania', es: 'Rumanía' },
  SA: { en: 'Saudi Arabia', es: 'Arabia Saudí' },
  SE: { en: 'Sweden', es: 'Suecia' },
  SG: { en: 'Singapore', es: 'Singapur' },
  SV: { en: 'El Salvador', es: 'El Salvador' },
  TH: { en: 'Thailand', es: 'Tailandia' },
  TR: { en: 'Turkey', es: 'Turquía' },
  US: { en: 'United States', es: 'Estados Unidos' },
  UY: { en: 'Uruguay', es: 'Uruguay' },
  ZA: { en: 'South Africa', es: 'Sudáfrica' },
} as const satisfies Record<string, CountryName>;

type CountryCode = keyof typeof COUNTRIES;

/** [country, name] or [country, English name, Spanish name] when they differ. */
type CityEntry = readonly [CountryCode, string, string?];

const CITIES: readonly CityEntry[] = [
  // Spain: provincial capitals and main cities
  ['ES', 'Madrid'], ['ES', 'Barcelona'], ['ES', 'Valencia'], ['ES', 'Seville', 'Sevilla'],
  ['ES', 'Zaragoza'], ['ES', 'Málaga'], ['ES', 'Murcia'], ['ES', 'Palma'], ['ES', 'Las Palmas de Gran Canaria'],
  ['ES', 'Bilbao'], ['ES', 'Alicante'], ['ES', 'Córdoba'], ['ES', 'Valladolid'], ['ES', 'Vigo'],
  ['ES', 'Gijón'], ['ES', 'A Coruña'], ['ES', 'Granada'], ['ES', 'Vitoria-Gasteiz'], ['ES', 'Elche'],
  ['ES', 'Oviedo'], ['ES', 'Santa Cruz de Tenerife'], ['ES', 'Pamplona'], ['ES', 'Almería'],
  ['ES', 'San Sebastián'], ['ES', 'Burgos'], ['ES', 'Albacete'], ['ES', 'Santander'],
  ['ES', 'Castellón de la Plana'], ['ES', 'Logroño'], ['ES', 'Badajoz'], ['ES', 'Salamanca'],
  ['ES', 'Huelva'], ['ES', 'Marbella'], ['ES', 'Lleida'], ['ES', 'Tarragona'], ['ES', 'León'],
  ['ES', 'Cádiz'], ['ES', 'Jaén'], ['ES', 'Ourense'], ['ES', 'Girona'], ['ES', 'Lugo'],
  ['ES', 'Cáceres'], ['ES', 'Santiago de Compostela'], ['ES', 'Guadalajara'], ['ES', 'Toledo'],
  ['ES', 'Pontevedra'], ['ES', 'Palencia'], ['ES', 'Ciudad Real'], ['ES', 'Zamora'], ['ES', 'Ávila'],
  ['ES', 'Cuenca'], ['ES', 'Huesca'], ['ES', 'Segovia'], ['ES', 'Soria'], ['ES', 'Teruel'],
  ['ES', 'Ceuta'], ['ES', 'Melilla'], ['ES', 'Ibiza'], ['ES', 'Mahón'], ['ES', 'Sabadell'],
  ['ES', 'Terrassa'], ['ES', 'Hospitalet de Llobregat'], ['ES', 'Badalona'], ['ES', 'Cartagena'],
  ['ES', 'Jerez de la Frontera'], ['ES', 'Móstoles'], ['ES', 'Alcalá de Henares'], ['ES', 'Getafe'],
  ['ES', 'Pozuelo de Alarcón'], ['ES', 'Majadahonda'], ['ES', 'Las Rozas'], ['ES', 'Sant Cugat del Vallès'],
  ['ES', 'Sitges'], ['ES', 'Reus'], ['ES', 'Torrevieja'], ['ES', 'Orihuela'], ['ES', 'Estepona'],
  ['ES', 'Benalmádena'], ['ES', 'Fuengirola'], ['ES', 'Mijas'], ['ES', 'Nerja'], ['ES', 'Ronda'],
  ['ES', 'Sotogrande'], ['ES', 'Algeciras'], ['ES', 'Mérida'], ['ES', 'Talavera de la Reina'],
  ['ES', 'Ponferrada'], ['ES', 'Ferrol'], ['ES', 'Avilés'], ['ES', 'Torrelavega'], ['ES', 'Irun'],
  ['ES', 'Getxo'], ['ES', 'Manresa'], ['ES', 'Mataró'], ['ES', 'Figueres'],
  ['ES', 'Gandia'], ['ES', 'Sagunto'], ['ES', 'Torrent'], ['ES', 'Paterna'], ['ES', 'Alzira'],
  ['ES', 'Xàtiva'], ['ES', 'Ontinyent'], ['ES', 'Alcoy'], ['ES', 'Elda'], ['ES', 'Villena'],
  ['ES', 'San Vicente del Raspeig'], ['ES', 'Santa Pola'], ['ES', 'El Campello'], ['ES', 'Villajoyosa'],
  ['ES', 'Benidorm'], ['ES', 'Altea'], ['ES', "L'Alfàs del Pi"], ['ES', 'Calp'], ['ES', 'Benissa'],
  ['ES', 'Teulada'], ['ES', 'Moraira'], ['ES', 'Xàbia'], ['ES', 'Jávea'], ['ES', 'Dénia'],
  ['ES', 'Pedreguer'], ['ES', 'Ondara'], ['ES', 'Pego'], ['ES', 'Oliva'], ['ES', 'Benitachell'],
  ['ES', 'Orba'], ['ES', 'Jalón'], ['ES', 'Llíber'], ['ES', 'Gata de Gorgos'], ['ES', 'Finestrat'],
  ['ES', 'La Nucía'], ['ES', 'Polop'], ['ES', 'Guadalest'], ['ES', 'Vila-real'], ['ES', 'Benicàssim'],
  ['ES', 'Benicarló'], ['ES', 'Vinaròs'], ['ES', 'Peñíscola'], ['ES', 'Lorca'], ['ES', 'Molina de Segura'],
  ['ES', 'Águilas'], ['ES', 'Mazarrón'], ['ES', 'San Javier'], ['ES', 'Roquetas de Mar'], ['ES', 'El Ejido'],
  ['ES', 'Mojácar'], ['ES', 'Motril'], ['ES', 'Antequera'], ['ES', 'Linares'], ['ES', 'Úbeda'],
  ['ES', 'Baeza'], ['ES', 'Écija'], ['ES', 'Dos Hermanas'], ['ES', 'El Puerto de Santa María'],
  ['ES', 'Sanlúcar de Barrameda'], ['ES', 'Chiclana de la Frontera'], ['ES', 'Tarifa'], ['ES', 'Plasencia'],
  ['ES', 'Arrecife'], ['ES', 'Puerto del Rosario'], ['ES', 'San Cristóbal de La Laguna'], ['ES', 'Adeje'],
  ['ES', 'Manacor'], ['ES', 'Inca'], ['ES', 'Sóller'], ['ES', 'Pollença'], ['ES', 'Ciutadella'],
  ['ES', 'Formentera'], ['ES', 'Santa Eulària des Riu'], ['ES', 'Sant Antoni de Portmany'],
  ['ES', 'Calvià'], ['ES', 'Andratx'], ['ES', 'Llucmajor'], ['ES', 'Felanitx'], ['ES', 'Alcúdia'],
  ['ES', 'Baqueira'], ['ES', 'Jaca'], ['ES', 'Calatayud'], ['ES', 'Tudela'], ['ES', 'Estella'],
  ['ES', 'Haro'], ['ES', 'Aranda de Duero'], ['ES', 'Miranda de Ebro'], ['ES', 'Medina del Campo'],
  ['ES', 'Benavente'], ['ES', 'Astorga'], ['ES', 'Ribadeo'], ['ES', 'Sanxenxo'], ['ES', 'Cambados'],
  ['ES', 'Llanes'], ['ES', 'Cangas de Onís'], ['ES', 'Comillas'], ['ES', 'Laredo'], ['ES', 'Castro Urdiales'],
  ['ES', 'Zarautz'], ['ES', 'Hondarribia'], ['ES', 'Eibar'], ['ES', 'Durango'], ['ES', 'Bermeo'],
  ['ES', 'Aranjuez'], ['ES', 'Chinchón'], ['ES', 'San Lorenzo de El Escorial'], ['ES', 'Alcobendas'],
  ['ES', 'San Sebastián de los Reyes'], ['ES', 'Tres Cantos'], ['ES', 'Boadilla del Monte'],
  ['ES', 'Villaviciosa de Odón'], ['ES', 'Torrejón de Ardoz'], ['ES', 'Leganés'], ['ES', 'Fuenlabrada'],
  ['ES', 'Alcorcón'], ['ES', 'Parla'], ['ES', 'Collado Villalba'], ['ES', 'Puertollano'], ['ES', 'Valdepeñas'],
  ['ES', 'Tomelloso'], ['ES', 'Hellín'], ['ES', 'Almansa'], ['ES', 'Requena'], ['ES', 'Utiel'],

  // Europe
  ['PT', 'Lisbon', 'Lisboa'], ['PT', 'Porto', 'Oporto'], ['PT', 'Faro'], ['PT', 'Braga'], ['PT', 'Coimbra'],
  ['PT', 'Cascais'], ['PT', 'Sintra'], ['PT', 'Comporta'], ['PT', 'Lagos'], ['PT', 'Funchal'],
  ['FR', 'Paris', 'París'], ['FR', 'Marseille', 'Marsella'], ['FR', 'Lyon'], ['FR', 'Toulouse'],
  ['FR', 'Nice', 'Niza'], ['FR', 'Nantes'], ['FR', 'Strasbourg', 'Estrasburgo'], ['FR', 'Montpellier'],
  ['FR', 'Bordeaux', 'Burdeos'], ['FR', 'Lille'], ['FR', 'Biarritz'], ['FR', 'Perpignan', 'Perpiñán'],
  ['FR', 'Cannes'], ['FR', 'Saint-Tropez'], ['FR', 'Avignon', 'Aviñón'], ['FR', 'Aix-en-Provence'],
  ['MC', 'Monaco', 'Mónaco'], ['AD', 'Andorra la Vella'],
  ['IT', 'Rome', 'Roma'], ['IT', 'Milan', 'Milán'], ['IT', 'Naples', 'Nápoles'], ['IT', 'Turin', 'Turín'],
  ['IT', 'Florence', 'Florencia'], ['IT', 'Venice', 'Venecia'], ['IT', 'Bologna', 'Bolonia'],
  ['IT', 'Genoa', 'Génova'], ['IT', 'Palermo'], ['IT', 'Verona'], ['IT', 'Bari'], ['IT', 'Lecce'],
  ['IT', 'Como'], ['IT', 'Cagliari'], ['IT', 'Catania'], ['IT', 'Trieste'], ['IT', 'Padua', 'Padua'],
  ['DE', 'Berlin', 'Berlín'], ['DE', 'Munich', 'Múnich'], ['DE', 'Hamburg', 'Hamburgo'],
  ['DE', 'Frankfurt', 'Fráncfort'], ['DE', 'Cologne', 'Colonia'], ['DE', 'Stuttgart'],
  ['DE', 'Düsseldorf'], ['DE', 'Leipzig'], ['DE', 'Dresden', 'Dresde'],
  ['GB', 'London', 'Londres'], ['GB', 'Manchester'], ['GB', 'Birmingham'], ['GB', 'Edinburgh', 'Edimburgo'],
  ['GB', 'Glasgow'], ['GB', 'Liverpool'], ['GB', 'Bristol'], ['GB', 'Oxford'], ['GB', 'Cambridge'],
  ['IE', 'Dublin', 'Dublín'], ['IE', 'Cork'],
  ['NL', 'Amsterdam', 'Ámsterdam'], ['NL', 'Rotterdam', 'Róterdam'], ['NL', 'The Hague', 'La Haya'],
  ['NL', 'Utrecht'], ['NL', 'Eindhoven'], ['NL', 'Almere'],
  ['BE', 'Brussels', 'Bruselas'], ['BE', 'Antwerp', 'Amberes'], ['BE', 'Ghent', 'Gante'], ['BE', 'Bruges', 'Brujas'],
  ['LU', 'Luxembourg', 'Luxemburgo'],
  ['CH', 'Zurich', 'Zúrich'], ['CH', 'Geneva', 'Ginebra'], ['CH', 'Basel', 'Basilea'], ['CH', 'Bern', 'Berna'],
  ['CH', 'Lausanne', 'Lausana'], ['CH', 'Lugano'],
  ['AT', 'Vienna', 'Viena'], ['AT', 'Salzburg', 'Salzburgo'], ['AT', 'Innsbruck'],
  ['DK', 'Copenhagen', 'Copenhague'], ['DK', 'Aarhus'],
  ['SE', 'Stockholm', 'Estocolmo'], ['SE', 'Gothenburg', 'Gotemburgo'], ['SE', 'Malmö'],
  ['NO', 'Oslo'], ['NO', 'Bergen'], ['FI', 'Helsinki'],
  ['PL', 'Warsaw', 'Varsovia'], ['PL', 'Kraków', 'Cracovia'], ['CZ', 'Prague', 'Praga'],
  ['HU', 'Budapest'], ['RO', 'Bucharest', 'Bucarest'], ['GR', 'Athens', 'Atenas'], ['GR', 'Thessaloniki', 'Salónica'],
  ['GR', 'Mykonos', 'Míkonos'], ['GR', 'Santorini'], ['MT', 'Valletta', 'La Valeta'],
  ['TR', 'Istanbul', 'Estambul'], ['TR', 'Ankara'], ['TR', 'Bodrum'],

  // Americas
  ['US', 'New York', 'Nueva York'], ['US', 'Los Angeles', 'Los Ángeles'], ['US', 'Chicago'],
  ['US', 'Miami'], ['US', 'San Francisco'], ['US', 'Boston'], ['US', 'Washington'], ['US', 'Seattle'],
  ['US', 'Houston'], ['US', 'Dallas'], ['US', 'Austin'], ['US', 'Atlanta'], ['US', 'Denver'],
  ['US', 'Las Vegas'], ['US', 'San Diego'], ['US', 'Philadelphia', 'Filadelfia'], ['US', 'Phoenix'],
  ['CA', 'Toronto'], ['CA', 'Montreal'], ['CA', 'Vancouver'], ['CA', 'Ottawa'],
  ['MX', 'Mexico City', 'Ciudad de México'], ['MX', 'Guadalajara'], ['MX', 'Monterrey'],
  ['MX', 'Cancún'], ['MX', 'Tulum'], ['MX', 'Playa del Carmen'], ['MX', 'Mérida'], ['MX', 'Oaxaca'],
  ['MX', 'Puebla'], ['MX', 'Querétaro'], ['MX', 'San Miguel de Allende'], ['MX', 'Los Cabos'],
  ['GT', 'Guatemala City', 'Ciudad de Guatemala'], ['SV', 'San Salvador'], ['CR', 'San José'],
  ['PA', 'Panama City', 'Ciudad de Panamá'], ['DO', 'Santo Domingo'], ['DO', 'Punta Cana'],
  ['CO', 'Bogotá'], ['CO', 'Medellín'], ['CO', 'Cartagena de Indias'], ['CO', 'Cali'],
  ['EC', 'Quito'], ['EC', 'Guayaquil'], ['PE', 'Lima'], ['PE', 'Cusco'], ['CL', 'Santiago'],
  ['CL', 'Valparaíso'], ['AR', 'Buenos Aires'], ['AR', 'Córdoba'], ['AR', 'Rosario'], ['AR', 'Mendoza'],
  ['UY', 'Montevideo'], ['UY', 'Punta del Este'], ['BR', 'São Paulo', 'São Paulo'],
  ['BR', 'Rio de Janeiro', 'Río de Janeiro'], ['BR', 'Brasília', 'Brasilia'],

  // Africa, Middle East, Asia, Oceania
  ['MA', 'Marrakesh', 'Marrakech'], ['MA', 'Casablanca'], ['MA', 'Rabat'], ['MA', 'Tangier', 'Tánger'],
  ['MA', 'Fez', 'Fez'], ['MA', 'Agadir'], ['MA', 'Dakhla'], ['EG', 'Cairo', 'El Cairo'],
  ['ZA', 'Cape Town', 'Ciudad del Cabo'], ['ZA', 'Johannesburg', 'Johannesburgo'],
  ['AE', 'Dubai', 'Dubái'], ['AE', 'Abu Dhabi', 'Abu Dabi'], ['QA', 'Doha'], ['SA', 'Riyadh', 'Riad'],
  ['IL', 'Tel Aviv'], ['IN', 'Mumbai', 'Bombay'], ['IN', 'New Delhi', 'Nueva Delhi'],
  ['CN', 'Beijing', 'Pekín'], ['CN', 'Shanghai', 'Shanghái'], ['HK', 'Hong Kong'], ['SG', 'Singapore', 'Singapur'],
  ['JP', 'Tokyo', 'Tokio'], ['JP', 'Kyoto', 'Kioto'], ['JP', 'Osaka'], ['KR', 'Seoul', 'Seúl'],
  ['TH', 'Bangkok'], ['AU', 'Sydney', 'Sídney'], ['AU', 'Melbourne'], ['NZ', 'Auckland'],
];

export type CitySuggestion = {
  city: string;
  country: string;
  label: string;
};

/** Lowercase without accents, so "almeria" finds "Almería". */
function fold(text: string) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

const INDEX = CITIES.map(([code, en, es]) => ({
  code,
  en,
  es: es ?? en,
  keys: [fold(en), fold(es ?? en)],
}));

export const CITY_SUGGESTION_MIN_CHARS = 3;

/** Cities whose name (in either language) starts with the query; then those that contain it. */
export function suggestCities(query: string, language: string, limit = 5): CitySuggestion[] {
  const needle = fold(query);
  if (needle.length < CITY_SUGGESTION_MIN_CHARS) return [];

  const lang = language.toLowerCase().startsWith('es') ? 'es' : 'en';
  const starts: CitySuggestion[] = [];
  const contains: CitySuggestion[] = [];
  const seen = new Set<string>();

  for (const entry of INDEX) {
    const startsWith = entry.keys.some((key) => key.startsWith(needle) || key.includes(` ${needle}`));
    const includes = startsWith || entry.keys.some((key) => key.includes(needle));
    if (!includes) continue;

    const city = entry[lang];
    const country = COUNTRIES[entry.code][lang];
    const label = `${city}, ${country}`;
    if (seen.has(label)) continue;
    seen.add(label);

    (startsWith ? starts : contains).push({ city, country, label });
  }

  return [...starts, ...contains].slice(0, limit);
}

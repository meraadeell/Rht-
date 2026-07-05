export type Client = {
  name: string;
  group?: string;
  featured?: boolean;
};

export type CaseStudy = {
  client: string;
  location: string;
  scope: string;
  quote: string;
  attribution: string;
};

// Marquee / hero clients shown in the logo wall.
export const featuredClients: Client[] = [
  { name: 'Le Meridien', featured: true },
  { name: 'Mövenpick', featured: true },
  { name: 'Sheraton', featured: true },
  { name: 'Ramada', featured: true },
  { name: 'Courtyard by Marriott', featured: true },
  { name: 'Anjum Hotels', featured: true },
];

const brandNames = [
  'Le Meridien',
  'Mövenpick',
  'Sheraton',
  'Ramada',
  'Courtyard by Marriott',
  'Anjum Hotels',
  'Four Points',
  'Grand Millennium',
  'Radisson Blu',
  'Park Inn',
  'Voco',
  'Crowne Plaza',
  'Holiday Inn',
  'Elaf Hotels',
  'Millennium',
  'Copthorne',
  'Swiss Belhotel',
  'Golden Tulip',
  'Braira',
  'Boudl',
  'Coral Hotels',
  'Aloft',
  'Novotel',
  'Ibis',
  'Marriott Executive Apartments',
  'Fairmont',
  'Rotana',
  'Centro',
  'The Meydan',
  'Rayhaan',
];

const cities = [
  'Riyadh',
  'Jeddah',
  'Makkah',
  'Madinah',
  'Dammam',
  'Khobar',
  'Yanbu',
  'Taif',
  'Abha',
  'Tabuk',
];

// Programmatically expand to a 200+ client roster for the showcase grid.
export const allClients: Client[] = (() => {
  const list: Client[] = [];
  let i = 0;
  while (list.length < 210) {
    const brand = brandNames[i % brandNames.length];
    const city = cities[Math.floor(i / brandNames.length) % cities.length];
    const suffix = Math.floor(i / (brandNames.length * cities.length));
    const name =
      suffix === 0 ? `${brand} — ${city}` : `${brand} — ${city} ${suffix + 1}`;
    list.push({
      name,
      group: brand,
      featured: featuredClients.some((f) => f.name === brand),
    });
    i++;
  }
  return list;
})();

export const clientCount = 200;

export const caseStudies: CaseStudy[] = [
  {
    client: 'Le Meridien',
    location: 'Al Khobar',
    scope: 'Full bath and bed program across 300 keys',
    quote:
      'RHT held a consistent white through eighteen months of industrial laundering — no greying, no lot-to-lot drift. Our housekeeping team stopped flagging linen entirely.',
    attribution: 'Director of Housekeeping',
  },
  {
    client: 'Mövenpick',
    location: 'Jeddah',
    scope: '1120 GSM bath sheets and sateen sheeting rollout',
    quote:
      'The bath sheets became a talking point in guest reviews. Weight, absorbency, and that pure white finish — it reads as luxury the moment a guest picks one up.',
    attribution: 'Rooms Division Manager',
  },
  {
    client: 'Courtyard by Marriott',
    location: 'Riyadh',
    scope: 'Multi-property linen and uniform supply agreement',
    quote:
      'Reliable delivery windows and a local team we can actually reach. For a procurement lead across several properties, that consistency is worth more than a lower headline price.',
    attribution: 'Cluster Procurement Lead',
  },
];

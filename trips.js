// Trip data and scoring. No page code here, so it can be tested on its own.
// Flights: Google Flights, per person, round trip. Stays: Booking.com, whole family, taxes included.
// Both checked 28 Dec 2026, for 11-21 June 2027 unless a flight has its own dates (d). Other costs are estimates.
// late = days between take-off and check-in. bag = extra bag fees of a low-cost airline.

const PEOPLE = 4;
const BUDGET = 9000;
const DATES = ['2027-06-11', '2027-06-21'];

const LEVELS = ['Off', 'Low', 'Medium', 'High', 'Very high', 'Critical'];

const CRITERIA = [
  { id: 'money', name: 'Money', level: 5, auto: true },
  { id: 'food', name: 'Food', level: 4 },
  { id: 'kids', name: 'Kids’ area and activities', level: 3 },
  { id: 'weather', name: 'June weather', level: 2 },
  { id: 'visits', name: 'Small visits', level: 2 },
  { id: 'travel', name: 'Short travel', level: 2, auto: true },
  { id: 'security', name: 'Security', level: 1, must: true },
  { id: 'beach', name: 'Near the beach', level: 1 },
  { id: 'pool', name: 'Pool', level: 1 },
];

const COSTS = [
  { id: 'flights', name: 'Flights' },
  { id: 'stay', name: 'Stay' },
  { id: 'food', name: 'Food' },
  { id: 'act', name: 'Activities' },
  { id: 'local', name: 'Getting around' },
  { id: 'extra', name: 'Extras' },
];

// flights: p = price per person, h = hours one way including the ride at the other end, s = stops
const TRIPS = [
  {
    id: 'algarve', name: 'Algarve', country: 'Portugal', style: 'Apartment with pool', art: 'algarve',
    code: 'LIS', tz: 5, late: 1, when: 'Other dates barely change it.',
    best: 'Direct flight, golden beaches, easy with kids',
    catch: 'The ocean is cool, about 18°C',
    flights: [
      { id: 'ts-lis', n: 'Air Transat to Lisbon, nonstop, then drive', p: 768, h: 9.5, s: 0 },
      { id: 'tp-fao', n: 'TAP to Faro, 1 stop', p: 1246, h: 14, s: 1 },
      { id: 'lh-fao', n: 'Lufthansa to Faro, 1 stop', p: 1393, h: 12.5, s: 1 },
    ],
    stays: [
      { id: 'quinta', n: 'Quinta da Praia, 1 bedroom, closer to beach', p: 2055, score: 8.6, r: { beach: 8, pool: 7 } },
      { id: 'marachique', n: 'Vila Marachique, 2 bedrooms', p: 2380, score: 9.2, r: {} },
      { id: 'palmeira', n: 'Vila Palmeira, 2 bedrooms, by the beach', p: 3930, score: 9.0, r: { beach: 9 } },
    ],
    cost: { food: [1250, 'Dinners out, breakfast and lunch at home'], act: [350, 'Cave boat, water park day'], local: [830, 'Car for 10 days, tolls, gas'], extra: [300, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 7, weather: 9, visits: 8, security: 9, beach: 7, pool: 8 },
    why: { food: 'Grilled fish, custard tarts, family restaurants', kids: 'Water parks and huge sandy beaches, no kids’ club', weather: '26°C, about 1 rainy day in 11', visits: 'Sea caves, boardwalks, old Lagos', security: 'Canada: normal precautions', beach: 'Short walk, wide and sandy', pool: 'Shared pools on site' },
    visits: [['Benagil sea caves', 'Short boat ride through golden arches'], ['Slide & Splash', 'Water park near Lagoa, half a day'], ['Alvor boardwalk', 'Flat dune walk with birds and boats']],
    eat: [['A Ribeira, Alvor', 'Fish grill run by the same family for three generations'], ['Pizzeria Napoli, Alvor', 'Family-run pizza for an easy night'], ['Faustinos, Alvor', 'Steak for you, kids’ menu for them']],
    days: ['Overnight flight to Lisbon', 'Drive south, pool, early night', 'Beach and the Alvor boardwalk', 'Boat to the sea caves', 'Slow morning, old Lagos at night', 'Slide & Splash water park', 'Beach, then fish dinner in Alvor', 'Silves castle and ice cream', 'Beach day', 'Last swim, pack', 'Drive to Lisbon, fly home'],
    june: { temp: 26, rain: 1, sea: 18 },
  },
  {
    id: 'curacao', name: 'Curaçao', country: 'Caribbean', style: 'Apartment with pool', art: 'curacao',
    code: 'CUR', tz: 0, late: 1, when: 'Other dates cost the same.',
    best: 'Calm coves, colourful town, no jet lag',
    catch: 'One stop, and it is windy',
    flights: [
      { id: 'avianca', n: 'Avianca, 1 stop, overnight', p: 648, h: 11.8, s: 1 },
      { id: 'copa', n: 'Copa, 1 stop, daytime', p: 824, h: 10.3, s: 1 },
    ],
    stays: [
      { id: 'malvales', n: 'Malvales Resort, 2 bedrooms', p: 2761, score: 9.3, r: {} },
      { id: 'turtle', n: 'Green Turtle Eco Lodge, 2 bedrooms', p: 2095, score: 8.2, r: { pool: 7 } },
    ],
    cost: { food: [1500, 'Restaurants cost more here'], act: [350, 'Aquarium, turtle beach, caves'], local: [900, 'Car for 10 days, gas'], extra: [280, 'Bags, insurance, phone data'] },
    rate: { food: 6, kids: 7, weather: 8, visits: 7, security: 8, beach: 7, pool: 8 },
    why: { food: 'Good variety, rarely outstanding', kids: 'Aquarium, shallow coves, turtles', weather: '30°C, short light showers, strong breeze', visits: 'Painted town, caves, wild beaches', security: 'Canada: normal precautions', beach: 'Short drive to calm coves', pool: 'Shared pool on site' },
    visits: [['Willemstad', 'Painted houses and a floating bridge'], ['Playa Grandi', 'See turtles close to shore'], ['Klein Knip', 'Small, calm, very blue beach']],
    june: { temp: 30, rain: 6, sea: 28 },
  },
  {
    id: 'crete', name: 'Crete', country: 'Greece', style: 'Small hotel by the beach', art: 'crete',
    code: 'CHQ', tz: 7, late: 1, when: 'These dates are already the cheapest.',
    best: 'Superb food, warm sea, almost no rain',
    catch: 'About 20 hours each way with the cheapest flight',
    flights: [
      { id: 'af-her', n: 'Air France to Heraklion, 1 stop, long wait', p: 1252, h: 20, s: 1 },
      { id: 'os-chq', n: 'Austrian to Chania, 1 stop', p: 1552, h: 15, s: 1 },
      { id: 'sn-chq', n: 'Brussels Airlines to Chania, 1 stop', p: 1620, h: 13, s: 1 },
    ],
    stays: [
      { id: 'abella', n: 'Abella Hotel, family room, 200 m from beach', p: 1548, score: 9.3, r: {} },
      { id: 'eva', n: 'Eva Suites, apartment, 100 m from beach', p: 1438, score: 8.7, r: {} },
      { id: 'ninemia', n: 'Ninemia, on the beach, with breakfast', p: 2952, score: 9.3, r: { beach: 10, pool: 8 } },
      { id: 'megalith', n: 'Megalith Villas, private pool', p: 5293, score: 9.9, r: { pool: 10, beach: 8 } },
    ],
    cost: { food: [1250, 'Tavernas most nights'], act: [300, 'Boat day, small museums'], local: [400, 'Car for 5 days'], extra: [300, 'Bags, insurance, phone data'] },
    rate: { food: 9, kids: 6, weather: 10, visits: 8, security: 9, beach: 9, pool: 7 },
    why: { food: 'Fresh, simple, generous taverna cooking', kids: 'Shallow beaches, few organised activities', weather: '28°C, about 1 rainy day in 11', visits: 'Old harbour, lagoons, mountain lake', security: 'Canada: normal precautions', beach: 'Short walk to a sandy beach', pool: 'Hotel pool' },
    visits: [['Chania old harbour', 'Lighthouse, ice cream, small boats'], ['Elafonissi', 'Shallow pink-sand lagoon, 1.5 h drive'], ['Lake Kournas', 'Pedal boats and turtles']],
    june: { temp: 28, rain: 1, sea: 24 },
  },
  {
    id: 'puglia', name: 'Puglia', country: 'Italy', style: 'Farm stay with pool', art: 'puglia',
    code: 'BRI', tz: 6, late: 1, when: 'Any day but Friday is a little cheaper.',
    best: 'The best food, pasta making, farm life',
    catch: 'The beach is a 30-minute drive',
    flights: [
      { id: 'kl-bri-12', n: 'KLM and Transavia to Bari, 1 stop', p: 865, h: 14.4, s: 1, d: ['2027-06-12', '2027-06-22'] },
      { id: 'af-bri', n: 'Air France and ITA to Bari, 2 stops', p: 893, h: 17.3, s: 2 },
      { id: 'lx-bri', n: 'SWISS to Bari, 1 stop', p: 1342, h: 11.6, s: 1 },
    ],
    stays: [
      { id: 'arco', n: 'Arco di Sole, farm apartment, breakfast', p: 2778, score: 9.6, r: {} },
      { id: 'quercia', n: 'La Quercia, 2 bedrooms, no breakfast', p: 2971, score: 9.9, r: {} },
      { id: 'isago', n: 'Trulli IsAgo, sleep in a trullo, breakfast', p: 3607, score: 9.8, r: {} },
      { id: 'fanizzi', n: 'Masseria Fanizzi, family room, breakfast', p: 3594, score: 9.5, r: {} },
    ],
    cost: { food: [1160, 'Breakfast included, dinners out'], act: [350, 'Pasta class, safari park'], local: [755, 'Car for 9 days, gas'], extra: [300, 'Bags, insurance, phone data'] },
    rate: { food: 10, kids: 7, weather: 9, visits: 9, security: 8, beach: 4, pool: 8 },
    why: { food: 'Farm cooking, fresh pasta, gelato', kids: 'Safari park, pasta making, space to run', weather: '29°C, about 2 or 3 rainy days in 11', visits: 'Fairy-tale trulli houses, sea towns', security: 'Canada: high caution, terrorism threat', beach: 'About 30 minutes by car', pool: 'Pool among the olive trees' },
    visits: [['Alberobello', 'Little stone houses with pointed roofs'], ['Zoosafari Fasano', 'Drive among giraffes and lions'], ['Polignano a Mare', 'Cliff town, gelato, tiny beach']],
    eat: [['Bère Vecchie, Cisternino', 'Pick your meat at the counter, they grill it'], ['Le Zie, Alberobello', 'Simple home cooking, kids welcome'], ['Da Bacco, Locorotondo', 'Try the bombette, little stuffed meat rolls']],
    days: ['Overnight flight', 'Land in Bari, pool, early night', 'Alberobello’s little stone houses', 'Pasta class, then the pool', 'Beach day near Savelletri', 'Zoosafari Fasano', 'Pool, then dinner in Cisternino', 'Polignano a Mare and gelato', 'Castellana caves', 'Beach day, last farm dinner', 'Fly home'],
    june: { temp: 29, rain: 3, sea: 24 },
  },
  {
    id: 'mexico', name: 'Riviera Maya', country: 'Mexico', style: 'All-inclusive resort', art: 'mexico',
    code: 'CUN', tz: 1, late: 0, when: 'Cheapest on Tuesdays and Saturdays.',
    best: 'Shortest flight, kids’ club, zero planning',
    catch: 'Rainy, humid, seaweed on the beach',
    flights: [
      { id: 'flair-cun', n: 'Flair, nonstop', p: 437, h: 5.3, s: 0, bag: 280, d: ['2027-06-12', '2027-06-22'] },
      { id: 'ts-cun', n: 'Air Transat, nonstop', p: 642, h: 5.3, s: 0 },
    ],
    stays: [
      { id: 'haciendas', n: 'Royal Haciendas, suite, weak beach', note: 'Cheapest rate, no refund.', p: 4373, score: 8.5, r: { beach: 3, kids: 8 } },
      { id: 'iberostar', n: 'Iberostar Waves Paraíso del Mar', p: 5754, score: 8.5, r: {} },
      { id: 'ocean', n: 'Ocean Riviera Paradise, suite', p: 5810, score: 8.6, r: {} },
      { id: 'paradisus', n: 'Paradisus Playa del Carmen, better food', p: 6960, score: 8.4, r: { food: 8 } },
    ],
    cost: { food: [100, 'Meals are included, airport snacks'], act: [380, 'Cenote day, Tulum ruins'], local: [160, 'Private airport transfer'], extra: [300, 'Bags, tips, insurance'] },
    rate: { food: 6, kids: 9, weather: 5, visits: 5, security: 6, beach: 6, pool: 10 },
    why: { food: 'Lots of choice, average buffets', kids: 'Kids’ club and splash area on site', weather: '30°C, humid, rain about 7 days in 11', visits: 'Day trips only, resort is isolated', security: 'Canada: high caution, but not a zone to avoid', beach: 'On the beach, seaweed likely in June', pool: 'Several large pools' },
    visits: [['Cenote Azul', 'Shallow natural pools, easy for kids'], ['Akumal bay', 'Snorkel where turtles feed'], ['Tulum ruins', 'Go at opening, before the heat']],
    june: { temp: 30, rain: 7, sea: 29 },
  },
  {
    id: 'sls', name: 'SLS Playa Mujeres', country: 'Mexico', style: 'All-inclusive resort, up to 7 nights', art: 'sls', town: 'Cancún',
    code: 'CUN', tz: 1, late: 0, when: 'The hotel has no room around 13 to 15 June.',
    best: 'Great food, calm beach, free kids’ club',
    catch: 'Over budget, and a shorter trip',
    flights: [
      { id: 'ts-7', n: 'Air Transat, nonstop', p: 652, h: 5.3, s: 0, d: ['2027-06-16', '2027-06-23'] },
      { id: 'ts-5', n: 'Air Transat, nonstop', p: 612, h: 5.3, s: 0, d: ['2027-06-16', '2027-06-21'] },
    ],
    // d on a stay = its own dates, the flight follows. q = what to search on Booking.com
    stays: [
      { id: 'week', q: 'SLS Playa Mujeres', n: '7 nights, ocean view room', note: 'Free cancellation until 8 June.', p: 8057, score: 8.7, r: {}, d: ['2027-06-16', '2027-06-23'] },
      { id: 'five', q: 'SLS Playa Mujeres', n: '5 nights, ocean view room', note: 'Free cancellation, check the date.', p: 5853, score: 8.7, r: {}, d: ['2027-06-16', '2027-06-21'] },
    ],
    cost: { food: [80, 'Meals are included, airport snacks'], act: [300, 'Ferry, golf cart, Maya ruins'], local: [220, 'Airport transfer, a few taxis'], extra: [300, 'Bags, tips, insurance'] },
    rate: { food: 8, kids: 8, weather: 5, visits: 6, security: 6, beach: 8, pool: 9 },
    why: { food: 'Many real restaurants, no dinner buffet', kids: 'Free club from age 4, water slides', weather: '30°C, humid, rain about 7 days in 11', visits: 'Isla Mujeres by ferry, small Maya ruins', security: 'Canada: high caution, but not a zone to avoid', beach: 'Private and calm, less seaweed than most', pool: 'Four pools, one with a splash zone' },
    visits: [['Playa Norte, Isla Mujeres', 'Shallow, clear water, 20 minutes by ferry'], ['Isla Mujeres by golf cart', 'Drive around the whole island'], ['El Meco, Cancún', 'Small Maya pyramid full of iguanas']],
    days: ['Morning flight, afternoon swim', 'Kids’ club, splash zone', 'Ferry to Isla Mujeres and Playa Norte', 'Beach and pool', 'El Meco early, then the pool', 'Golf cart around Isla Mujeres', 'Last beach day, movie night', 'Swim, then fly home'],
    june: { temp: 30, rain: 7, sea: 29 },
  },
  {
    id: 'split', name: 'Resort + Valladolid', country: 'Mexico', style: '6 nights resort, 4 nights house', art: 'split', town: 'Playa del Carmen', nights: 6,
    code: 'CUN', tz: 1, late: 0, when: 'Cheapest on Tuesdays and Saturdays.',
    best: 'Kids’ club first, then cenotes and pyramids',
    catch: 'One move mid-trip, same rainy season',
    flights: [
      { id: 'flair-cun', n: 'Flair, nonstop', p: 437, h: 5.3, s: 0, bag: 280, d: ['2027-06-12', '2027-06-22'] },
      { id: 'ts-cun', n: 'Air Transat, nonstop', p: 642, h: 5.3, s: 0 },
    ],
    stays: [
      { id: 'haciendas-house', n: 'Royal Haciendas + pool house', note: 'Cheapest rate, resort part has no refund.', p: 3402, score: 8.5, r: { beach: 3 } },
      { id: 'iberostar-house', n: 'Iberostar Selection + pool house', p: 4754, score: 8.6, r: {} },
      { id: 'riu-lodge', n: 'Riu Playacar + The Blue Eco Lodge', p: 5589, score: 8.8, r: { beach: 6 } },
      { id: 'coral-house', n: 'Ocean Coral + pool house', p: 3008, score: 8.1, r: { food: 7 } },
    ],
    cost: { food: [580, 'Included at resort, then local places'], act: [450, 'Cenotes, ruins, flamingo boat'], local: [455, 'Transfer, then car for 5 days'], extra: [300, 'Bags, tips, insurance'] },
    rate: { food: 8, kids: 8, weather: 5, visits: 9, security: 6, beach: 5, pool: 9 },
    why: { food: 'Decent resort, then real Yucatán cooking', kids: 'Kids’ club 6 days, cenotes after', weather: '30 to 32°C, humid, rain about 7 days in 11', visits: 'Cenotes, pyramids, flamingos', security: 'Canada: high caution, but not a zone to avoid', beach: 'Beach for 6 nights, then inland', pool: 'Resort pools, then your own' },
    visits: [['Cenote Zací', 'Swim in a cave pool right in town'], ['Ek Balam', 'Quiet jungle pyramid'], ['Río Lagartos', 'Boat ride to see flamingos']],
    eat: [['El Mesón del Marqués, Valladolid', 'Yucatán classics in a leafy courtyard'], ['Echate un Taco, Valladolid', 'Slow-cooked pork tacos, closed Sundays'], ['El Atrio del Mayab, Valladolid', 'Platters to share, so kids can taste']],
    days: ['Morning flight, afternoon swim', 'Beach and kids’ club', 'Shallow cenote near the resort', 'Pool day', 'Tulum ruins at opening time', 'Last resort day', 'Drive to Valladolid, Cenote Zací', 'Ek Balam pyramid, your own pool', 'Flamingo boat at Río Lagartos', 'Chichén Itzá early, tacos at night', 'Drive to Cancún, fly home'],
    june: { temp: 31, rain: 7, sea: 29 },
  },
  {
    id: 'samui', name: 'Koh Samui', country: 'Thailand', style: 'Villa with private pool', art: 'samui',
    code: 'USM', tz: 11, late: 2, when: 'Cheapest around 13 to 23 June, still far over budget.',
    best: 'Private pool, amazing food, cheap on site',
    catch: 'Flights alone cost more than the budget',
    flights: [
      { id: 'qr-usm', n: 'Qatar Airways, 2 stops', p: 2618, h: 26.4, s: 2 },
      { id: 'af-usm', n: 'Air France, 2 stops', p: 2446, h: 33.2, s: 2 },
      { id: 'os-usm', n: 'Austrian, 2 stops', p: 2135, h: 37.2, s: 2, d: ['2027-06-13', '2027-06-23'] },
    ],
    stays: [
      { id: 'seadance', n: 'Sea Dance, 2-bedroom pool villa, breakfast', p: 2400, score: 8.9, r: {} },
      { id: 'melia', n: 'Meliá, suite on the beach, breakfast', p: 5574, score: 8.9, r: { kids: 8, beach: 9 } },
    ],
    cost: { food: [800, 'Eating out is cheap'], act: [400, 'Elephant sanctuary, island boat day'], local: [200, 'Taxis'], extra: [350, 'Bags, insurance, phone data'] },
    rate: { food: 9, kids: 6, weather: 6, visits: 8, security: 6, beach: 7, pool: 10 },
    why: { food: 'Fresh, varied, mild dishes for kids too', kids: 'Elephants and boats, no kids’ club', weather: '32°C, short showers about 6 days in 11', visits: 'Markets, temples, islands', security: 'Canada: high caution, border zone to avoid', beach: 'Short ride to a calm bay', pool: 'Your own private pool' },
    visits: [['Elephant sanctuary', 'Feed them, no riding'], ['Ang Thong islands', 'Boat day among green peaks'], ['Fisherman’s Village', 'Friday night food market']],
    june: { temp: 32, rain: 6, sea: 30 },
  },
  {
    id: 'martinique', name: 'Martinique', country: 'Caribbean', style: 'Apartment by the beach', art: 'martinique',
    code: 'FDF', tz: 0, late: 0, when: 'Cheapest on Mondays, Tuesdays and Thursdays.',
    best: 'Nonstop in 5 hours, French-speaking, turtles',
    catch: 'Restaurants are pricey, short showers',
    flights: [
      { id: 'ac-fdf', n: 'Air Canada, nonstop', p: 680, h: 5.8, s: 0, d: ['2027-06-10', '2027-06-21'] },
    ],
    stays: [
      { id: 'reve', n: 'Séjour de Rêve, 2 bedrooms by the beach', p: 2129, score: 9.4, r: {} },
      { id: 'seacove', n: 'SeaCove Villas, private pool, sea view', p: 2758, score: 9.6, r: { pool: 10, beach: 7 } },
      { id: 'oursins', n: 'Villa Bord de Mer, 3 bedrooms, private pool', p: 4062, score: 9.3, r: { pool: 10 } },
    ],
    cost: { food: [1700, 'Beach grills, some meals at home'], act: [350, 'Turtle boat trip, gardens'], local: [800, 'Car for 11 days, gas'], extra: [300, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 6, weather: 7, visits: 8, security: 9, beach: 9, pool: 8 },
    why: { food: 'Creole grills and French bakeries', kids: 'Turtles and calm bays, no kids’ club', weather: '30°C, short showers about 5 days in 11', visits: 'Turtle bays, gardens, a volcano', security: 'Canada: normal precautions', beach: 'Calm Caribbean side, usually spared by seaweed', pool: 'Pool on site' },
    visits: [['Grande Anse d’Arlet', 'Turtles close to shore, lunch on the sand'], ['Jardin de Balata', 'Rope bridges among giant flowers'], ['Anse Dufour', 'Tiny fishing beach, turtles in the morning']],
    eat: [['Ti Sable, Grande Anse', 'Feet in the sand, music on Sundays'], ['Le Ti Taurus, Anse Mitan', 'Fresh fish and a kids’ menu on the beach'], ['La Petite Crêperie, Trois-Îlets', 'Simple crêpes for an easy night']],
    days: ['Morning flight, sunset swim', 'Beach by the house', 'Turtles at Anse Dufour, lunch on the sand', 'Pool and Trois-Îlets village', 'Balata garden’s rope bridges', 'Beach day', 'Turtle and dolphin boat trip', 'Saint-Pierre, town under the volcano', 'Pool, crêpes for dinner', 'Habitation Clément garden', 'Grande Anse one last time', 'Fly home'],
    june: { temp: 30, rain: 5, sea: 29 },
  },
  {
    id: 'guadeloupe', name: 'Guadeloupe', country: 'Caribbean', style: 'Beach village with pool', art: 'guadeloupe',
    code: 'PTP', tz: 0, late: 0, when: 'Cheapest on Wednesdays, Fridays and Sundays.',
    best: 'Nonstop, shallow lagoon, French-speaking',
    catch: 'Seaweed can reach the beach in June',
    flights: [
      { id: 'ac-ptp', n: 'Air Canada, nonstop', p: 721, h: 5.5, s: 0, d: ['2027-06-11', '2027-06-20'] },
    ],
    stays: [
      { id: 'surlaplage', n: 'Sur la Plage, 2 bedrooms, playground', p: 2137, score: 8.6, r: {} },
      { id: 'macloa', n: 'Ti Macloa, 2 bedrooms on the beach', p: 2608, score: 8.9, r: { kids: 6 } },
    ],
    cost: { food: [1400, 'Creole restaurants, some meals at home'], act: [350, 'Zoo, aquarium, island boat'], local: [650, 'Car for 9 days, gas'], extra: [300, 'Bags, insurance, phone data'] },
    rate: { food: 7, kids: 7, weather: 7, visits: 7, security: 9, beach: 7, pool: 8 },
    why: { food: 'Creole cooking, fish, coconut ice cream', kids: 'Shallow lagoon, playground, rainforest zoo', weather: '30°C, short showers about 6 days in 11', visits: 'Hanging bridges, aquarium, tiny islands', security: 'Canada: normal precautions', beach: 'Shallow lagoon, seaweed possible in June', pool: 'Large pool near the sand' },
    visits: [['Zoo de Guadeloupe', 'Hanging bridges in the rainforest'], ['Aquarium de la Guadeloupe', 'Good for a rainy hour'], ['Îlet du Gosier', 'Short boat ride to a tiny island']],
    eat: [['Le Lucullus, Sainte-Anne', 'Fish and Creole cooking on the beach'], ['Koté Sud, Sainte-Anne', 'A few steps from Caravelle beach'], ['La Traditionnelle Chez Nicole, Sainte-Anne', 'Creole plates and coconut ice cream']],
    days: ['Morning flight, lagoon swim', 'Beach and pool', 'Sainte-Anne market, coconut ice cream', 'Zoo and its hanging bridges', 'Beach day', 'Boat to Îlet du Gosier', 'Aquarium, then the pool', 'Pointe des Châteaux cliffs', 'Last lagoon day', 'Fly home'],
    june: { temp: 30, rain: 6, sea: 29 },
  },
  {
    id: 'costa', name: 'Costa Dorada', country: 'Spain', style: 'Beach town near Barcelona', art: 'costa',
    code: 'BCN', tz: 6, late: 1, when: 'Other dates barely change it.',
    best: 'Theme park, Roman ruins, nonstop flight',
    catch: 'Overnight flight, 6 hours of jet lag',
    flights: [
      { id: 'ts-bcn', n: 'Air Transat to Barcelona, nonstop, then drive', p: 853, h: 8.8, s: 0 },
      { id: 'ac-bcn', n: 'Air Canada to Barcelona, nonstop, then drive', p: 1044, h: 9.1, s: 0 },
    ],
    stays: [
      { id: 'sunset', n: 'Sunset Cambrils, 2 bedrooms, 250 m from beach', p: 2692, score: 9.0, r: {} },
      { id: 'rovira', n: 'Hotel Rovira, family room, breakfast', p: 3156, score: 8.6, r: { beach: 10 } },
      { id: 'eldorado', n: 'Estival ElDorado, suite, kids’ pool, breakfast', p: 4222, score: 8.7, r: { beach: 10, pool: 9 } },
    ],
    cost: { food: [1300, 'Seafood dinners, some meals at home'], act: [650, 'Theme park day, Roman ruins'], local: [550, 'Car for 5 days, gas'], extra: [300, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 9, weather: 9, visits: 8, security: 8, beach: 9, pool: 7 },
    why: { food: 'Fresh seafood, rice dishes, good value', kids: 'Theme park with a Sesame Street area', weather: '28°C, about 1 rainy day in 11', visits: 'Roman arena, Barcelona, river delta', security: 'Canada: high caution, terrorism threat', beach: 'Long sandy beach, short walk', pool: 'Pool on site' },
    visits: [['PortAventura', 'Theme park with a Sesame Street area'], ['Roman amphitheatre, Tarragona', 'An arena right by the sea'], ['Park Güell, Barcelona', 'Gaudí’s mosaic dragon']],
    eat: [['El Pòsit, Cambrils', 'Seafood and rice, with a kids’ menu'], ['Al Punt, Cambrils', 'Small, warm, good with family'], ['Xiringuito del Mar, Cambrils', 'Slow lunch by the beach']],
    days: ['Overnight flight', 'Drive to Cambrils, beach, early night', 'Beach and the fishing port', 'PortAventura theme park', 'Pool day', 'Roman arena in Tarragona', 'Beach, seafood by the port', 'Ebro delta, birds and rice fields', 'Beach day', 'Barcelona and the mosaic dragon', 'Fly home'],
    june: { temp: 28, rain: 1, sea: 24 },
  },
];

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

// 10 at 75% of budget or less, 7 right on budget, 0 at 140% of budget
function moneyScore(total, budget) {
  const r = total / Math.max(1, budget);
  if (r <= 0.75) return 10;
  if (r <= 1) return 10 - ((r - 0.75) / 0.25) * 3;
  return clamp(7 - ((r - 1) / 0.4) * 7, 0, 10);
}

// Loses points for each hour after 4 h, each stop and each hour of time difference
function travelScore(h, stops, tz) {
  return clamp((100 - 4 * Math.max(0, h - 4) - 5 * stops - 1.5 * Math.abs(tz)) / 10, 0, 10);
}

// Flights that match the dates of the stay, when the stay has its own dates
const flightsFor = (t, s) => s.d ? t.flights.filter(f => String(f.d) === String(s.d)) : t.flights;

// o = what the family changed on this trip: {f, s, cost:{}, rate:{}}
function evaluate(t, o, crits, budget) {
  o = o || {};
  const s = t.stays.find(x => x.id === o.s) || t.stays[0], fl = flightsFor(t, s);
  const f = fl.find(x => x.id === o.f) || fl[0];
  const oc = o.cost || {}, or = o.rate || {};
  const cost = {
    flights: oc.flights ?? f.p * PEOPLE,
    stay: oc.stay ?? s.p,
  };
  for (const k of ['food', 'act', 'local', 'extra']) cost[k] = oc[k] ?? t.cost[k][0] + (k === 'extra' ? f.bag || 0 : 0);
  const total = Object.values(cost).reduce((a, b) => a + b, 0);
  const rate = {};
  for (const c of crits) {
    if (c.id === 'money') rate.money = moneyScore(total, budget);
    else if (c.id === 'travel') rate.travel = travelScore(o.h ?? f.h, o.st ?? f.s, o.tz ?? t.tz);
    else rate[c.id] = or[c.id] ?? s.r?.[c.id] ?? t.rate[c.id] ?? 5;
  }
  const sum = crits.reduce((a, c) => a + c.level, 0);
  const score = sum ? crits.reduce((a, c) => a + c.level * rate[c.id], 0) / sum * 10 : 0;
  const fails = crits.filter(c => c.must && rate[c.id] < 5).map(c => c.name);
  return { f, s, cost, total, rate, score, fails };
}

// Weight of each criterion, rounded so equal levels always read the same
function shares(crits) {
  const sum = crits.reduce((a, c) => a + c.level, 0) || 1;
  return Object.fromEntries(crits.map(c => [c.id, Math.round(c.level / sum * 100)]));
}

// The mix of flight and stay that scores best with the current weights, if it beats the chosen one
function bestSwap(t, o, crits, budget) {
  const now = evaluate(t, o, crits, budget);
  let best = null;
  for (const f of t.flights) for (const s of t.stays) {
    const oc = { ...(o || {}).cost };
    if (oc.flights != null || oc.stay != null) return null;
    const e = evaluate(t, { ...o, f: f.id, s: s.id }, crits, budget);
    if (e.total > now.total && e.total > budget) continue; // never push further over budget
    if (e.score >= now.score + 1 && (!best || e.score > best.score)) best = e;
  }
  return best && { ...best, saves: now.total - best.total, from: now.score };
}

if (typeof module !== 'undefined') module.exports = { TRIPS, CRITERIA, COSTS, LEVELS, BUDGET, DATES, PEOPLE, evaluate, moneyScore, travelScore, shares, bestSwap, flightsFor };

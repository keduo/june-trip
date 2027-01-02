// Trip data and scoring. No page code here, so it can be tested on its own.
// Flights: Google Flights, per person, round trip. Stays: Booking.com and Airbnb, whole family, taxes included.
// Both checked 28 Dec 2026, for 15 days, 20 June to 4 July 2027 unless a flight has its own dates (d). Other costs are estimates.
// Every trip leaves on 19, 20 or 21 June. Costa Dorada stays include about $45 of tourist tax that Booking.com leaves out.
// late = days between take-off and check-in. bag = extra bag fees of a low-cost airline. to = airport, when it is not the trip's usual one.
// On a stay: air = Airbnb room number (guest score out of 5), none = Booking.com (out of 10). In a two-part stay the Airbnb is the second part. why = reasons that differ from the trip's.
// The first stay is where a trip starts: the best score, unless another costs far more. style, best and catch on a stay replace the trip's.
// found = when its prices were checked, if later than the others. Hawaii is the only 18-day trip, and its flights start as paid with points (0 in cash).
// nights = nights at the first place, q and town = what to search on Booking.com, c = costs and days = plan that differ from the trip's.

const PEOPLE = 4;
const BUDGET = 9000;
const DATES = ['2027-06-20', '2027-07-04'];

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
    code: 'FAO', tz: 5, late: 1, when: 'The 20th costs about the same.',
    best: 'Direct flight, golden beaches, easy with kids',
    catch: 'The ocean is cool, about 19°C',
    flights: [
      { id: 'tp-lis', n: 'TAP to Lisbon, nonstop, then drive', p: 1034, h: 9.8, s: 0, to: 'LIS', d: ['2027-06-21', '2027-07-05'] },
      { id: 'ts-fao', n: 'Air Transat to Faro, nonstop', p: 1141, h: 7.4, s: 0, d: ['2027-06-21', '2027-07-05'] },
    ],
    stays: [
      { id: 'dream', n: 'Dreamalvor, 1 bedroom, big balcony', note: 'Price when signed in to Booking.com. Free cancellation until 22 May.', p: 2485, score: 9.5, r: {} },
      { id: 'quinta', n: 'Quinta da Praia, 1 bedroom, closer to beach', note: 'Price when signed in to Booking.com. Free cancellation until 7 June.', p: 2842, score: 8.6, r: { beach: 8, pool: 7 } },
      { id: 'dunas', n: 'Dunas do Alvor, 2 bedrooms, by the beach', note: 'Part of the price is refundable.', p: 3102, score: 9.1, r: { beach: 9 } },
      { id: 'belo', air: '19208957', n: 'Belo Horizonte, Carvoeiro, 2 bedrooms, kids’ pool', note: 'Free cancellation until 22 May. About $45 of local tax on arrival.', p: 2959, score: 4.96, r: { kids: 8, beach: 6 }, why: { kids: 'Playground and paddling pool on site, water parks nearby', beach: '15-minute walk', pool: 'Big shared pool and a paddling pool' } },
      { id: 'chico', air: '965013937546887963', n: 'Casa Mestre Chico, little house, private pool', note: 'Free cancellation until 22 May. The beach is 2 km away.', p: 3158, score: 5, r: { beach: 5, pool: 9 }, why: { beach: '5-minute drive', pool: 'Your own, heated on request' } },
    ],
    cost: { food: [1800, 'Dinners out, breakfast and lunch at home'], act: [450, 'Cave boat, dolphins, water park'], local: [1100, 'Car for 2 weeks, tolls, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 7, weather: 9, visits: 8, security: 9, beach: 7, pool: 8 },
    why: { food: 'Grilled fish, custard tarts, family restaurants', kids: 'Water parks and huge sandy beaches, no kids’ club', weather: '28°C, about 1 rainy day in 15', visits: 'Sea caves, boardwalks, old Lagos', security: 'Canada: normal precautions', beach: 'Short walk, wide and sandy', pool: 'Shared pools on site' },
    visits: [['Benagil sea caves', 'Short boat ride through golden arches'], ['Slide & Splash', 'Water park near Lagoa, half a day'], ['Alvor boardwalk', 'Flat dune walk with birds and boats']],
    eat: [['A Ribeira, Alvor', 'Fish grill run by the same family for three generations'], ['Pizzeria Napoli, Alvor', 'Family-run pizza for an easy night'], ['Faustinos, Alvor', 'Steak for you, kids’ menu for them']],
    days: ['Overnight flight', 'Land, pool, early night', 'Beach and the Alvor boardwalk', 'Boat to the sea caves', 'Slow morning, old Lagos at night', 'Slide & Splash water park', 'Beach, then fish dinner in Alvor', 'Silves castle and ice cream', 'Beach day', 'Sagres cliffs and lighthouse', 'Pool day, pizza night', 'Dolphin boat from Lagos', 'Long sandy Meia Praia', 'Last swim, pack', 'Fly home'],
    june: { temp: 28, rain: 1, sea: 19 },
  },
  {
    id: 'curacao', name: 'Curaçao', country: 'Caribbean', style: 'Villa with private pool', art: 'curacao',
    code: 'CUR', tz: 0, late: 0, when: 'The 20th is the cheapest of the three days.',
    best: 'Calm coves, colourful town, no jet lag',
    catch: 'One stop, and it is windy',
    flights: [
      { id: 'ac-cur', n: 'Air Canada, 1 stop, daytime', p: 718, h: 8.5, s: 1 },
      { id: 'copa', n: 'Copa, 1 stop, daytime', p: 949, h: 10.3, s: 1 },
    ],
    stays: [
      { id: 'quiet', air: '53749090', n: 'Quiet Villa, 2 bedrooms, private pool', note: 'Free cancellation until 14 June.', p: 2458, score: 4.86, r: { pool: 9 } },
      { id: 'solar', n: 'Solar Verde Villa, 2 bedrooms, private pool', note: 'Free cancellation until 14 June.', p: 3138, score: 9.0, r: { pool: 9 } },
      { id: 'turtle', n: 'Green Turtle Eco Lodge, 2 bedrooms', note: 'Free cancellation until 5 June.', p: 2891, score: 8.2, r: { pool: 7 } },
      { id: 'malvales', n: 'Malvales Resort, 2 bedrooms', note: 'Free cancellation until 20 May.', p: 3792, score: 9.3, r: {} },
      { id: 'seaturtle', air: '1358081111780629970', n: 'The Sea Turtle, 2 bedrooms, shared pool', note: 'Free cancellation until 14 June. Two minutes from Caracas Bay beach.', p: 2628, score: 4.96, r: { pool: 7 } },
    ],
    cost: { food: [2150, 'Restaurants cost more here'], act: [450, 'Aquarium, turtle beach, caves'], local: [1200, 'Car for 2 weeks, gas'], extra: [320, 'Bags, insurance, phone data'] },
    rate: { food: 6, kids: 7, weather: 8, visits: 7, security: 8, beach: 7, pool: 8 },
    why: { food: 'Good variety, rarely outstanding', kids: 'Aquarium, shallow coves, turtles', weather: '30°C, short light showers, strong breeze', visits: 'Painted town, caves, wild beaches', security: 'Canada: normal precautions', beach: 'Short drive to calm coves', pool: 'Private or shared, it depends on the stay' },
    visits: [['Willemstad', 'Painted houses and a floating bridge'], ['Playa Grandi', 'See turtles close to shore'], ['Klein Knip', 'Small, calm, very blue beach']],
    june: { temp: 30, rain: 7, sea: 28 },
  },
  {
    id: 'crete', name: 'Crete', country: 'Greece', style: 'Apartment by the beach', art: 'crete',
    code: 'HER', tz: 7, late: 1, when: 'The 21st has the best short flights.',
    best: 'Superb food, warm sea, almost no rain',
    catch: 'About 14 hours each way',
    flights: [
      { id: 'lh-her', n: 'Lufthansa to Heraklion, 1 stop, then drive', p: 1769, h: 14.4, s: 1, d: ['2027-06-21', '2027-07-05'] },
      { id: 'kl-her', n: 'KLM and Transavia to Heraklion, 1 stop, long wait', p: 1592, h: 21.2, s: 1, d: ['2027-06-21', '2027-07-05'] },
    ],
    stays: [
      { id: 'eva', n: 'Eva Suites, apartment, 100 m from beach', note: 'Cheapest rate, no refund.', p: 2538, score: 8.7, r: {} },
      { id: 'kalimera', n: 'Kalimera, apartment, 50 m from beach', note: 'Cheapest rate, no refund.', p: 2772, score: 9.1, r: { pool: 8 } },
      { id: 'eden', n: 'Eden Beach, 1 bedroom, on the beach', note: 'Cheapest rate, no refund.', p: 3450, score: 9.4, r: { beach: 10, pool: 8 } },
      { id: 'chrisi', air: '34859038', n: 'Chrisi Akti apartment, 1 bedroom, 100 m from beach', note: 'Free cancellation until 22 May.', p: 2872, score: 4.93, r: {} },
      { id: 'socrates', air: '1547923511854296534', n: 'Socrates Holidays, 2 bedrooms, pool terrace', note: 'Only 8 reviews so far. Free cancellation until 22 May. The beach is a 7-minute walk.', p: 3328, score: 5, r: { beach: 8 } },
    ],
    cost: { food: [1800, 'Tavernas most nights'], act: [420, 'Boat days, small museums'], local: [540, 'Car for a week'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 9, kids: 6, weather: 10, visits: 8, security: 9, beach: 9, pool: 7 },
    why: { food: 'Fresh, simple, generous taverna cooking', kids: 'Shallow beaches, few organised activities', weather: '29°C, about 1 rainy day in 15', visits: 'Old harbour, lagoons, mountain lake', security: 'Canada: normal precautions', beach: 'Short walk to a sandy beach', pool: 'Shared pool' },
    visits: [['Chania old harbour', 'Lighthouse, ice cream, small boats'], ['Elafonissi', 'Shallow pink-sand lagoon, 1.5 h drive'], ['Lake Kournas', 'Pedal boats and turtles']],
    june: { temp: 29, rain: 1, sea: 25 },
  },
  {
    id: 'puglia', name: 'Puglia', country: 'Italy', style: 'Trullo house with pool', art: 'puglia',
    code: 'BRI', tz: 6, late: 1, when: 'All three days cost about the same.',
    best: 'The best food, pasta making, farm life',
    catch: 'The beach is a 30-minute drive',
    flights: [
      { id: 'af-bri', n: 'Air France to Bari, 1 stop', p: 1298, h: 12.9, s: 1 },
      { id: 'af-bri-slow', n: 'Air France to Bari, 1 stop, long wait', p: 1173, h: 18.6, s: 1 },
    ],
    stays: [
      { id: 'nonni', town: 'Martina Franca', n: 'I Trulli dei Nonni, 2-bedroom trullo house', note: 'Price when signed in to Booking.com. Free cancellation until 30 May.', p: 2994, score: 9.0, r: {} },
      { id: 'arco', n: 'Arco di Sole, farm apartment, breakfast', note: 'Cheapest rate, no refund.', p: 4169, score: 9.6, r: {} },
      { id: 'quercia', n: 'La Quercia, 2 bedrooms, no breakfast', note: 'Free cancellation until 6 June.', p: 4400, score: 9.9, r: {} },
      { id: 'semeraro', air: '1360142370486163703', n: 'Masseria Semeraro, 2-bedroom trullo', note: 'Free cancellation until 6 June. Some beds are sofa beds.', p: 3170, score: 4.88, r: {} },
      { id: 'libeccio', air: '1370904489036419196', n: 'Casa Libeccio, 2-bedroom house by the pool', note: 'Free cancellation until 6 June.', p: 3302, score: 4.96, r: {} },
    ],
    cost: { food: [1680, 'Dinners out, simple breakfasts and lunches'], act: [450, 'Pasta class, safari park, caves'], local: [1050, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 10, kids: 7, weather: 10, visits: 9, security: 8, beach: 4, pool: 8 },
    why: { food: 'Farm cooking, fresh pasta, gelato', kids: 'Safari park, pasta making, space to run', weather: '30°C, about 1 rainy day in 15', visits: 'Fairy-tale trulli houses, sea towns', security: 'Canada: high caution, terrorism threat', beach: 'About 30 minutes by car', pool: 'Pool among the olive trees' },
    visits: [['Alberobello', 'Little stone houses with pointed roofs'], ['Zoosafari Fasano', 'Drive among giraffes and lions'], ['Polignano a Mare', 'Cliff town, gelato, tiny beach']],
    eat: [['Bère Vecchie, Cisternino', 'Pick your meat at the counter, they grill it'], ['Le Zie, Alberobello', 'Simple home cooking, kids welcome'], ['Da Bacco, Locorotondo', 'Try the bombette, little stuffed meat rolls']],
    days: ['Overnight flight', 'Land in Bari, pool, early night', 'Alberobello’s little stone houses', 'Pasta class, then the pool', 'Beach day near Savelletri', 'Zoosafari Fasano', 'Pool, then dinner in Cisternino', 'Polignano a Mare and gelato', 'Slow pool day', 'Castellana caves', 'Beach and dunes at Torre Guaceto', 'Ostuni, the white town', 'Pool, Locorotondo at night', 'Beach day, last farm dinner', 'Fly home'],
    june: { temp: 30, rain: 1, sea: 25 },
  },
  {
    id: 'mexico', name: 'Riviera Maya', country: 'Mexico', style: 'All-inclusive resort', art: 'mexico',
    code: 'CUN', tz: 1, late: 0, when: 'The 19th is the cheapest of the three days.',
    best: 'Shortest flight, kids’ club, zero planning',
    catch: 'Rainy, humid, seaweed on the beach',
    flights: [
      { id: 'flair-cun', n: 'Flair, nonstop', p: 521, h: 5.3, s: 0, bag: 280, d: ['2027-06-19', '2027-07-03'] },
      { id: 'ac-cun', n: 'Air Canada, nonstop', p: 667, h: 5.3, s: 0, d: ['2027-06-19', '2027-07-03'] },
      { id: 'ts-cun', n: 'Air Transat, nonstop', p: 876, h: 5.3, s: 0, d: ['2027-06-19', '2027-07-03'] },
    ],
    stays: [
      { id: 'playacar', air: '1399617453764215011', n: 'Playacar condo, 2 bedrooms, meals not included', note: 'Free cancellation until 19 May. The beach is a 5-minute ride.', p: 2438, score: 4.93, r: { food: 8, kids: 5, visits: 6, pool: 8 },
        c: { food: [1800, 'Breakfast at home, meals out in Playa'], local: [450, 'Airport transfer, taxis'] },
        style: 'Condo with pool, near the beach', best: 'Shortest flight, tacos and cafés close by', catch: 'No kids’ club, humid, seaweed on the beach',
        why: { food: 'Tacos, seafood and cafés in town', kids: 'Pool and beach, no kids’ club', visits: 'Walk or ride to town, day trips by van', beach: '5-minute ride, seaweed likely in June', pool: 'Shared pool right outside the door' } },
      { id: 'maroma', n: 'Catalonia Playa Maroma, better beach', note: 'Free cancellation until 13 June.', p: 5028, score: 8.0, r: { beach: 7, kids: 7 } },
      { id: 'haciendas', n: 'Royal Haciendas, suite, weak beach', note: 'Cheapest rate, no refund.', p: 6510, score: 8.5, r: { beach: 3, kids: 8 } },
      { id: 'ocean', n: 'Ocean Riviera Paradise, suite', note: 'Cheapest rate, no refund.', p: 8221, score: 8.6, r: {} },
      { id: 'paradisus', n: 'Paradisus Playa del Carmen, better food', note: 'Cheapest rate, no refund.', p: 9739, score: 8.4, r: { food: 8 } },
      { id: 'akumal', air: '776265733588709721', n: 'Bougainvillea condo, Akumal, 2 bedrooms, meals not included', note: 'Free cancellation until 19 May. You need a car.', p: 1493, score: 4.93, r: { food: 7, kids: 5, visits: 7, pool: 8 },
        c: { food: [1800, 'Breakfast at home, simple meals out'], local: [1000, 'Car for 2 weeks, gas'] },
        style: 'Condo by the sea', best: 'Shortest flight, turtles and cenotes close by', catch: 'No kids’ club, humid, seaweed on the beach',
        why: { food: 'Small local places, your own kitchen', kids: 'Turtles nearby, no kids’ club', visits: 'Turtles, Tulum and cenotes close by', beach: 'By the sea, seaweed likely in June', pool: 'Shared pools, one by the ocean' } },
    ],
    cost: { food: [120, 'Meals are included, airport snacks'], act: [480, 'Cenote day, Tulum ruins, boat trip'], local: [160, 'Private airport transfer'], extra: [340, 'Bags, tips, insurance'] },
    rate: { food: 6, kids: 9, weather: 5, visits: 5, security: 6, beach: 6, pool: 10 },
    why: { food: 'Lots of choice, average buffets', kids: 'Kids’ club and kids’ pool on site', weather: '30°C, humid, rain about 9 days in 15', visits: 'Day trips only, resort is isolated', security: 'Canada: high caution, but not a zone to avoid', beach: 'On the beach, seaweed likely in June', pool: 'Several large pools' },
    visits: [['Cenote Azul', 'Shallow natural pools, easy for kids'], ['Akumal bay', 'Snorkel where turtles feed'], ['Tulum ruins', 'Go at opening, before the heat']],
    june: { temp: 30, rain: 9, sea: 29 },
  },
  {
    id: 'sls', name: 'SLS Playa Mujeres', country: 'Mexico', style: 'All-inclusive week, then Isla Mujeres', art: 'sls', town: 'Cancún',
    code: 'CUN', tz: 1, late: 0, when: 'The 19th is the cheapest of the three days.',
    best: 'Great food, calm beach, then island life',
    catch: 'Far over budget',
    flights: [
      { id: 'flair-cun', n: 'Flair, nonstop', p: 521, h: 5.3, s: 0, bag: 280, d: ['2027-06-19', '2027-07-03'] },
      { id: 'ac-cun', n: 'Air Canada, nonstop', p: 667, h: 5.3, s: 0, d: ['2027-06-19', '2027-07-03'] },
    ],
    stays: [
      { id: 'isla', q: 'SLS Playa Mujeres', nights: 7, n: '7 nights at SLS + 7 in an Isla Mujeres apartment', note: 'Both have free cancellation, the apartment (Mar y Chelo) until 26 April.', p: 9315, score: 8.7, r: {} },
      { id: 'full', q: 'SLS Playa Mujeres', n: '14 nights at SLS, ocean view room', note: 'Free cancellation until 11 June.', p: 15701, score: 8.7, r: { visits: 6 },
        c: { food: [120, 'Meals are included, airport snacks'], local: [260, 'Airport transfer, a few taxis'] },
        days: ['Morning flight, afternoon swim', 'Kids’ club, splash zone', 'Ferry to Isla Mujeres and Playa Norte', 'Beach and pool', 'El Meco early, then the pool', 'Beach day, movie night', 'Golf cart around Isla Mujeres', 'Slow pool day', 'Kids’ club, lunch for two', 'Maya museum in Cancún', 'Beach and sand castles', 'Boat trip to snorkel', 'Beach and pool', 'Last beach day', 'Swim, then fly home'] },
      { id: 'punta', q: 'SLS Playa Mujeres', air: '650812263334046945', nights: 7, n: '7 nights at SLS + 7 in a Punta Sur condo', note: 'Both have free cancellation, the condo until 26 May. It is 15 minutes from Playa Norte.', p: 8774, score: 4.85, r: { beach: 7 } },
      { id: 'casa', q: 'SLS Playa Mujeres', air: '1490631307891267485', nights: 7, n: '7 nights at SLS + 7 in a house with private pool', note: 'Both have free cancellation, the resort until 11 June.', p: 9679, score: 4.88, r: {} },
    ],
    cost: { food: [950, 'Included at SLS, then island places'], act: [450, 'Golf cart, snorkel boat, Maya ruins'], local: [350, 'Transfers, ferry, a few taxis'], extra: [340, 'Bags, tips, insurance'] },
    rate: { food: 8, kids: 8, weather: 6, visits: 7, security: 6, beach: 8, pool: 9 },
    why: { food: 'Many real restaurants, no dinner buffet', kids: 'Free club from age 4, water slides, then the beach', weather: '30°C, humid, rain about 7 days in 15', visits: 'Isla Mujeres by ferry, small Maya ruins', security: 'Canada: high caution, but not a zone to avoid', beach: 'Private and calm, then shallow Playa Norte', pool: 'Four pools, one with a splash zone' },
    visits: [['Playa Norte, Isla Mujeres', 'Shallow, clear water, 20 minutes by ferry'], ['Isla Mujeres by golf cart', 'Drive around the whole island'], ['El Meco, Cancún', 'Small Maya pyramid full of iguanas']],
    days: ['Morning flight, afternoon swim', 'Kids’ club, splash zone', 'Beach and pool', 'El Meco early, then the pool', 'Kids’ club, lunch for two', 'Beach day, movie night', 'Last resort day', 'Ferry to Isla Mujeres, sunset swim', 'Playa Norte, shallow and clear', 'Golf cart around the island', 'Punta Sur cliffs and iguanas', 'Boat trip to snorkel', 'Beach day, tacos at night', 'Last swim, pack', 'Ferry, then fly home'],
    june: { temp: 30, rain: 7, sea: 29 },
  },
  {
    id: 'split', guide: 'https://keduo.github.io/june-trip/valladolid.html', found: '28 December to 1 January', name: 'Resort + Valladolid', country: 'Mexico', style: '7 nights resort, 7 nights house', art: 'split', town: 'Playa del Carmen', nights: 7,
    code: 'CUN', tz: 1, late: 0, when: 'The 19th is the cheapest of the three days.',
    best: 'Kids’ club first, then cenotes and pyramids',
    catch: 'One move mid-trip, same rainy season',
    flights: [
      { id: 'flair-cun', n: 'Flair, nonstop', p: 525.5, h: 5.3, s: 0, bag: 280, d: ['2027-06-19', '2027-07-03'] },
      { id: 'ac-cun', n: 'Air Canada, nonstop', p: 759.25, h: 5.3, s: 0, d: ['2027-06-19', '2027-07-03'] },
      { id: 'ts-cun', n: 'Air Transat, nonstop', p: 871.75, h: 5.3, s: 0, d: ['2027-06-19', '2027-07-03'] },
    ],
    stays: [
      { id: 'maroma-luna', air: '1063786636167891597', n: 'Catalonia Playa Maroma + Quinta Luna, garden cottage', note: 'Both have free cancellation, the resort until 13 June. The cottage is 10 minutes from town.', p: 3397, score: 4.98, r: { beach: 6, kids: 7 } },
      { id: 'maroma-house', n: 'Catalonia Playa Maroma + pool house', note: 'Both have free cancellation, the resort until 13 June.', p: 3843, score: 8.0, r: { beach: 6, kids: 7 } },
      { id: 'haciendas-house', n: 'Royal Haciendas + pool house', note: 'Cheapest rate, resort part has no refund.', p: 4414, score: 8.5, r: { beach: 3 } },
      { id: 'riu-house', n: 'Riu Playacar + pool house', note: 'Both have free cancellation, the resort until 15 June.', p: 6399, score: 8.8, r: { beach: 6 } },
      { id: 'maroma-bikes', air: '555587446264899926', n: 'Catalonia Playa Maroma + house with pool and bikes', note: 'Both have free cancellation, the resort until 13 June.', p: 3614, score: 4.97, r: { beach: 6, kids: 7 } },
    ],
    cost: { food: [940, 'Included at resort, then local places'], act: [742, 'Zoo, cenotes, ruins, flamingo boat'], local: [786, 'Transfer, car for 9 days, gas, tolls'], extra: [340, 'Bags, tips, insurance'] },
    rate: { food: 8, kids: 8, weather: 5, visits: 9, security: 6, beach: 5, pool: 9 },
    why: { food: 'Decent resort, then real Yucatán cooking', kids: 'Kids’ club for a week, cenotes after', weather: '30 to 33°C, humid, rain about 8 days in 15', visits: 'Cenotes, pyramids, flamingos', security: 'Canada: high caution, but not a zone to avoid', beach: 'Beach for 7 nights, then inland', pool: 'Resort pools, then one at the house' },
    visits: [['Cenote Zací', 'Swim in a cave pool right in town'], ['Ek Balam', 'Quiet jungle pyramid'], ['Río Lagartos', 'Boat ride to see flamingos']],
    eat: [['El Mesón del Marqués, Valladolid', 'Yucatán classics in a leafy courtyard'], ['Echate un Taco, Valladolid', 'Slow-cooked pork tacos, closed Sundays'], ['El Atrio del Mayab, Valladolid', 'Platters to share, so kids can taste']],
    days: ['Morning flight, afternoon swim', 'Beach day', 'First kids’ club', 'Pool day', 'Beach, dinner out at the resort', 'Zoo where kids touch the animals', 'Tulum ruins, then Cenote Azul', 'Drive to Valladolid, house pool', 'Cenote Zací, ice cream', 'Ek Balam pyramid, then the pool', 'Flamingo boat at Río Lagartos', 'Slow day, light show at night', 'Chichén Itzá early, then the pool', 'Two cave cenotes, last good dinner', 'Drive to Cancún, fly home'],
    june: { temp: 32, rain: 8, sea: 29 },
  },
  {
    id: 'samui', name: 'Koh Samui', country: 'Thailand', style: 'Villa with private pool', art: 'samui',
    code: 'USM', tz: 11, late: 2, when: 'Far over budget on all three days.',
    best: 'Private pool, amazing food, cheap on site',
    catch: 'Flights alone cost more than the whole budget',
    flights: [
      { id: 'af-usm', n: 'Air France, 2 stops', p: 2446, h: 27.3, s: 2 },
      { id: 'qr-usm', n: 'Qatar Airways, 2 stops', p: 2872, h: 25.4, s: 2 },
    ],
    stays: [
      { id: 'coconut', air: '24439732', n: 'Family villa, 3 bedrooms, private pool', note: 'Free cancellation until 20 June. The beach is a 10-minute walk.', p: 2456, score: 4.81, r: {}, why: { beach: '10-minute walk to a calm bay' } },
      { id: 'valentine', n: 'Valentine Village, 3-bedroom villa, private pool', note: 'Price when signed in to Booking.com. Free cancellation until 7 June.', p: 3648, score: 9.1, r: {} },
      { id: 'seadance', n: 'Sea Dance, 2-bedroom pool villa, breakfast', note: 'Price when signed in to Booking.com, no refund.', p: 5077, score: 8.9, r: {} },
      { id: 'melia', n: 'Meliá, suite on the beach, breakfast', note: 'Cheapest rate, no refund.', p: 9950, score: 8.9, r: { kids: 8, beach: 9, pool: 9 } },
      { id: 'plailaem', air: '1240614148168658305', n: 'Plai Laem villa, 2 bedrooms, private pool', note: 'Free cancellation until 22 May. The beach is 150 m away. Electricity is extra.', p: 3195, score: 4.93, r: { beach: 8 } },
    ],
    cost: { food: [1150, 'Eating out is cheap'], act: [500, 'Elephant sanctuary, island boat day'], local: [280, 'Taxis'], extra: [400, 'Bags, insurance, phone data'] },
    rate: { food: 9, kids: 6, weather: 6, visits: 8, security: 6, beach: 7, pool: 10 },
    why: { food: 'Fresh, varied, mild dishes for kids too', kids: 'Elephants and boats, no kids’ club', weather: '32°C, short showers about 8 days in 15', visits: 'Markets, temples, islands', security: 'Canada: high caution, border zone to avoid', beach: 'Short ride to a calm bay', pool: 'Your own private pool' },
    visits: [['Elephant sanctuary', 'Feed them, no riding'], ['Ang Thong islands', 'Boat day among green peaks'], ['Fisherman’s Village', 'Friday night food market']],
    june: { temp: 32, rain: 8, sea: 31 },
  },
  {
    id: 'martinique', name: 'Martinique', country: 'Caribbean', style: 'Apartment by the beach', art: 'martinique',
    code: 'FDF', tz: 0, late: 0, when: 'The 20th is the cheapest of the three days.',
    best: 'Nonstop in 5 hours, French-speaking, turtles',
    catch: 'Restaurants are pricey, short showers',
    flights: [
      { id: 'ts-fdf', n: 'Air Transat, nonstop', p: 921, h: 5.8, s: 0 },
    ],
    stays: [
      { id: 'kady-air', air: '1238145', n: 'Kay Kady, 2 bedrooms, sea view', note: 'Looks like the one on Booking.com, with 31 reviews here. Free cancellation until 20 May.', p: 2033, score: 4.77, r: {} },
      { id: 'kady', q: 'KAY KADY vue mer piscine proche plage', n: 'Kay Kady, 2 bedrooms, sea view', note: 'Only 6 reviews so far. Free cancellation until 22 May.', p: 2062, score: 9.2, r: {} },
      { id: 'residence', q: 'Location saisonnière dans résidence avec piscine', n: 'Anse à l’Âne apartment, 2 small bedrooms', note: 'Free cancellation until 20 May.', p: 2172, score: 9.2, r: {} },
      { id: 'reve', n: 'Séjour de Rêve, 2 bedrooms by the beach', note: 'Free cancellation until 20 April.', p: 2674, score: 9.4, r: {} },
      { id: 'eden', air: '49415078', n: 'Ti Eden Créole, 2 bedrooms, 50 m from beach', note: 'Small, made for 2 adults and 2 children. Partial refund until 12 June.', p: 2190, score: 4.95, r: {} },
    ],
    cost: { food: [2150, 'Beach grills, some meals at home'], act: [450, 'Turtle boat trip, gardens'], local: [1000, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 6, weather: 7, visits: 8, security: 9, beach: 9, pool: 8 },
    why: { food: 'Creole grills and French bakeries', kids: 'Turtles and calm bays, no kids’ club', weather: '30°C, short showers about 8 days in 15', visits: 'Turtle bays, gardens, a volcano', security: 'Canada: normal precautions', beach: 'Calm Caribbean side, usually spared by seaweed', pool: 'Pool on site' },
    visits: [['Grande Anse d’Arlet', 'Turtles close to shore, lunch on the sand'], ['Jardin de Balata', 'Rope bridges among giant flowers'], ['Anse Dufour', 'Tiny fishing beach, turtles in the morning']],
    eat: [['Ti Sable, Grande Anse', 'Feet in the sand, music on Sundays'], ['Le Ti Taurus, Anse Mitan', 'Fresh fish and a kids’ menu on the beach'], ['La Petite Crêperie, Trois-Îlets', 'Simple crêpes for an easy night']],
    days: ['Morning flight, sunset swim', 'Beach by the house', 'Turtles at Anse Dufour, lunch on the sand', 'Pool and Trois-Îlets village', 'Balata garden’s rope bridges', 'Beach day', 'Turtle and dolphin boat trip', 'Saint-Pierre, town under the volcano', 'Pool, crêpes for dinner', 'Les Salines, long white beach', 'Pottery village, then the pool', 'Habitation Clément garden', 'Slow beach day', 'Grande Anse one last time', 'Fly home'],
    june: { temp: 30, rain: 8, sea: 29 },
  },
  {
    id: 'guadeloupe', name: 'Guadeloupe', country: 'Caribbean', style: 'Little house with pool', art: 'guadeloupe',
    code: 'PTP', tz: 0, late: 0, when: 'The 19th is much cheaper, with no nonstop flight on the 21st.',
    best: 'Nonstop, shallow lagoon, French-speaking',
    catch: 'Seaweed can reach the beach in June',
    flights: [
      { id: 'ts-ptp', n: 'Air Transat, nonstop', p: 839, h: 5.5, s: 0, d: ['2027-06-19', '2027-07-03'] },
    ],
    stays: [
      { id: 'crystal', air: '735409516074700988', n: 'Crystal Beach, 2 bedrooms, on the beach, kids’ pool', note: 'Free cancellation until 19 May. In Saint-François, about 20 minutes from Sainte-Anne.', p: 1576, score: 4.88, r: {}, style: 'Apartment on the beach', best: 'Nonstop, right on the beach, French-speaking', why: { kids: 'Kids’ pool, beach at the door, rainforest zoo', beach: 'Right on the sand, seaweed possible in June', pool: 'Two pools, one shallow for kids' } },
      { id: 'tcho', n: 'Gîtes Kaz Tchò, 2-bedroom house', note: 'Free cancellation until 19 May. The beach is a 14-minute walk.', p: 1344, score: 8.9, r: { kids: 6, beach: 6, pool: 7 } },
      { id: 'surlaplage', n: 'Sur la Plage, 2 bedrooms, playground', note: 'Cheapest rate, no refund.', p: 2922, score: 8.6, r: {} },
      { id: 'macloa', n: 'Ti Macloa, 2 bedrooms on the beach', note: 'Free cancellation until 19 May.', p: 4095, score: 8.9, r: { kids: 6 } },
      { id: 'coco', air: '1300151051152223700', n: 'Villa Coco Cozy, 2 bedrooms, sea view', note: 'Partial refund until 19 May. You drive to the beach.', p: 2223, score: 5, r: { kids: 6, beach: 5, pool: 7 }, why: { kids: 'Rainforest zoo and lagoons by car', beach: 'Short drive', pool: 'Shared pool' } },
    ],
    cost: { food: [2150, 'Creole restaurants, some meals at home'], act: [480, 'Zoo, aquarium, island boats'], local: [970, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 7, kids: 7, weather: 6, visits: 7, security: 9, beach: 7, pool: 8 },
    why: { food: 'Creole cooking, fish, coconut ice cream', kids: 'Shallow lagoon, playground, rainforest zoo', weather: '30°C, short showers about 9 days in 15', visits: 'Hanging bridges, aquarium, tiny islands', security: 'Canada: normal precautions', beach: 'Shallow lagoon, seaweed possible in June', pool: 'Large pool near the sand' },
    visits: [['Zoo de Guadeloupe', 'Hanging bridges in the rainforest'], ['Aquarium de la Guadeloupe', 'Good for a rainy hour'], ['Îlet du Gosier', 'Short boat ride to a tiny island']],
    eat: [['Le Lucullus, Sainte-Anne', 'Fish and Creole cooking on the beach'], ['Koté Sud, Sainte-Anne', 'A few steps from Caravelle beach'], ['La Traditionnelle Chez Nicole, Sainte-Anne', 'Creole plates and coconut ice cream']],
    days: ['Morning flight, lagoon swim', 'Beach and pool', 'Sainte-Anne market, coconut ice cream', 'Zoo and its hanging bridges', 'Beach day', 'Boat to Îlet du Gosier', 'Aquarium, then the pool', 'Pointe des Châteaux cliffs', 'Slow lagoon day', 'Easy waterfall, Cascade aux Écrevisses', 'Ferry to Les Saintes', 'Pool day', 'Snorkel at Malendure beach', 'Last lagoon day', 'Fly home'],
    june: { temp: 30, rain: 9, sea: 29 },
  },
  {
    id: 'costa', name: 'Costa Dorada', country: 'Spain', style: 'Beach town near Barcelona', art: 'costa',
    code: 'BCN', tz: 6, late: 1, when: 'The 19th costs about the same.',
    best: 'Theme park, Roman ruins, nonstop flight',
    catch: 'Overnight flight, 6 hours of jet lag',
    flights: [
      { id: 'ts-bcn', n: 'Air Transat to Barcelona, nonstop, then drive', p: 1130, h: 8.8, s: 0 },
      { id: 'ac-bcn', n: 'Air Canada to Barcelona, nonstop, then drive', p: 1370, h: 9.1, s: 0 },
    ],
    stays: [
      { id: 'ona', town: 'Salou', n: 'Ona Jardines Paraisol, 1 bedroom, pool slide', note: 'Free cancellation until 13 June. The beach is 850 m away.', p: 2487, score: 8.8, r: { beach: 8, pool: 8 } },
      { id: 'suites', town: 'Salou', n: 'Ona Suites Salou, 1 bedroom, 80 m from beach', note: 'Free cancellation until 13 June.', p: 2751, score: 8.8, r: {} },
      { id: 'rosales', town: 'Cambrils', n: 'Casa Rosales 7, 3 bedrooms, 500 m from beach', note: 'Price when signed in to Booking.com, no refund.', p: 2782, score: 9.1, r: {} },
      { id: 'eldorado', town: 'Cambrils', n: 'Estival ElDorado, suite, kids’ pool, breakfast', note: 'Free cancellation until 13 June.', p: 8069, score: 8.7, r: { beach: 10, pool: 9 } },
      { id: 'port', air: '791310263744867876', n: 'Cambrils Port apartment, 2 bedrooms, 100 m from beach', note: 'Free cancellation until 21 May. The bathroom is being redone this winter.', p: 2964, score: 4.86, r: {} },
      { id: 'priorat', air: '1004427958110179768', n: 'Salou apartment, 2 bedrooms, bunk beds', note: 'Partial refund until 13 June. The beach is a 10-minute walk.', p: 2835, score: 4.88, r: { beach: 8 } },
    ],
    cost: { food: [1850, 'Seafood dinners, some meals at home'], act: [800, 'Theme park, water park, Roman ruins'], local: [720, 'Car for a week, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 9, weather: 9, visits: 8, security: 8, beach: 9, pool: 7 },
    why: { food: 'Fresh seafood, rice dishes, good value', kids: 'Theme park with a Sesame Street area', weather: '29°C, about 2 rainy days in 15', visits: 'Roman arena, Barcelona, river delta', security: 'Canada: high caution, terrorism threat', beach: 'Long sandy beach, short walk', pool: 'Pool on site' },
    visits: [['PortAventura', 'Theme park with a Sesame Street area'], ['Roman amphitheatre, Tarragona', 'An arena right by the sea'], ['Park Güell, Barcelona', 'Gaudí’s mosaic dragon']],
    eat: [['El Pòsit, Cambrils', 'Seafood and rice, with a kids’ menu'], ['Al Punt, Cambrils', 'Small, warm, good with family'], ['Xiringuito del Mar, Cambrils', 'Slow lunch by the beach']],
    days: ['Overnight flight', 'Drive to the coast, beach, early night', 'Beach and Cambrils fishing port', 'PortAventura theme park', 'Pool day', 'Roman arena in Tarragona', 'Beach, seafood by the port', 'Ebro delta, birds and rice fields', 'Beach day', 'Montblanc’s medieval walls', 'Aquopolis water park', 'Slow day, ice cream by the sea', 'Barcelona and the mosaic dragon', 'Last beach day', 'Fly home'],
    june: { temp: 29, rain: 2, sea: 25 },
  },
  {
    id: 'mallorca', name: 'Mallorca', country: 'Spain', style: 'Apartment by the beach', art: 'mallorca', town: 'Alcúdia',
    code: 'PMI', tz: 6, late: 1, when: 'The only nonstop flight we found leaves on the 20th.',
    best: 'Shallow turquoise beach, caves, a wooden tram',
    catch: 'Peak season flights are expensive',
    flights: [
      { id: 'ba-pmi', n: 'British Airways, 1 stop', p: 1199, h: 13, s: 1, d: ['2027-06-19', '2027-07-03'] },
      { id: 'ac-pmi', n: 'Air Canada, nonstop', p: 1628, h: 8.9, s: 0 },
    ],
    stays: [
      { id: 'lago', town: 'Playa de Muro', n: 'HSM Lago Park, 1 bedroom, 150 m from beach', note: 'Free cancellation until 12 June.', p: 3096, score: 8.4, r: {} },
      { id: 'grupotel', q: 'Grupotel Port d\'Alcudia', n: 'Grupotel Port d’Alcúdia, 1 bedroom, playground', note: 'Price when signed in to Booking.com. Free cancellation until 14 June.', p: 5091, score: 8.6, r: { beach: 8 } },
      { id: 'viva', town: 'Playa de Muro', n: 'Viva Blue, 1 bedroom, kids’ club, breakfast', note: 'Cheapest rate, no refund.', p: 7016, score: 8.9, r: { kids: 9, pool: 9 } },
      { id: 'tamarells', air: '15418599', n: 'Villa Tamarells, 3 bedrooms, private pool', note: 'Free cancellation until 20 May. The beach is a 10-minute walk.', p: 4020, score: 4.68, r: { kids: 7, beach: 8 }, why: { kids: 'Playground 50 m away, water park nearby', pool: 'Your own small pool' } },
      { id: 'panoramic', air: '1004173487020463334', n: 'The Panoramic, 2 bedrooms, bay view', note: 'Free cancellation until 20 May. The beach is 650 m away.', p: 4471, score: 4.72, r: { kids: 7, beach: 8 }, why: { kids: 'Kids’ pool, water park nearby', pool: 'Shared pool and a kids’ pool' } },
    ],
    cost: { food: [1950, 'Dinners out, breakfast and lunch at home'], act: [620, 'Caves, wooden train, water park, boat'], local: [1000, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 8, weather: 10, visits: 8, security: 8, beach: 9, pool: 8 },
    why: { food: 'Paella by the sea, tapas, fresh fish', kids: 'Kids’ pool and evening shows, water park nearby', weather: '30°C, about 1 rainy day in 15', visits: 'Cave lake, wooden tram, walled old town', security: 'Canada: high caution, terrorism threat', beach: 'Long, sandy and shallow, short walk', pool: 'Two pools, one part just for kids' },
    visits: [['Caves of Drach', 'Music and a boat on an underground lake'], ['Sóller tram', 'Old wooden tram that rolls to the beach'], ['Alcúdia old town', 'Walk on the walls, then ice cream']],
    eat: [['Can Gavella, Playa de Muro', 'Paella right on the sand'], ['Ponderosa Beach, Playa de Muro', 'Kids play in the sand while you eat'], ['Merlet, Alcúdia', 'Small family-run tapas place, book ahead']],
    days: ['Overnight flight', 'Land in Palma, drive north, early night', 'Beach and pool', 'Alcúdia’s old walls and ice cream', 'Beach day, paella on the sand', 'Caves of Drach and their lake', 'Slow pool day', 'Wooden tram in Sóller', 'Beach day', 'Hidropark water park', 'S’Albufera, birds and easy bikes', 'Boat trip from Alcúdia', 'Pollença steps, tapas at night', 'Last beach day, pack', 'Fly home'],
    june: { temp: 30, rain: 1, sea: 25 },
  },
  {
    id: 'bali', name: 'Bali', country: 'Indonesia', style: 'Villa with private pool in Sanur', art: 'bali', town: 'Sanur',
    code: 'DPS', tz: 12, late: 1, when: 'The 21st is the best day. The connection in Seoul is short.',
    best: 'Private pool, calm beach, animals and rice fields',
    catch: 'About 29 hours to get there, 12 hours of jet lag',
    flights: [
      { id: 'dl-dps', n: 'Delta and Korean Air, 2 stops', p: 1923, h: 28.8, s: 2, d: ['2027-06-21', '2027-07-05'] },
      { id: 'ek-dps', n: 'Emirates, 1 stop', p: 2586, h: 24.2, s: 1, d: ['2027-06-21', '2027-07-05'] },
    ],
    stays: [
      { id: 'stylish', air: '1079657086280655700', n: 'Pool villa near Mertasari, 2 bedrooms, private pool', note: 'Free cancellation until 16 June. The beach is 10 minutes by scooter or taxi.', p: 1304, score: 4.92, r: { beach: 5 }, why: { beach: '10-minute ride to calm, shallow water' } },
      { id: 'lenny', air: '21573678', n: 'Lenny Villa, 3 bedrooms, private pool', note: 'Free cancellation until 22 May. The beach is a 15-minute walk.', p: 2124, score: 4.89, r: {} },
      { id: 'bumiayu', q: 'villa bumiayu 3', n: 'Villa Bumiayu 3, 2 bedrooms, private pool', note: 'Free cancellation until 20 June. The beach is a 14-minute walk.', p: 2410, score: 9.3, r: {} },
      { id: 'taksu', n: 'Taksu Sanur Hotel, family room, breakfast', note: 'Free cancellation until 16 June. The beach is a 10-minute walk.', p: 2991, score: 8.8, r: { pool: 8 }, why: { pool: 'Shared hotel pool' } },
    ],
    cost: { food: [1150, 'Eating out is cheap'], act: [600, 'Safari park, bird park, driver days'], local: [350, 'Taxis, airport transfers'], extra: [620, 'Visas, Bali tax, bags, insurance'] },
    rate: { food: 8, kids: 8, weather: 9, visits: 9, security: 6, beach: 7, pool: 10 },
    why: { food: 'Mild rice and noodle dishes, beach cafés', kids: 'Safari and bird parks, cafés with play areas', weather: '30°C, dry season, about 3 rainy days in 15', visits: 'Rice terraces, temples, animals', security: 'Canada: high caution in all of Indonesia', beach: 'Calm and shallow behind a reef', pool: 'Your own private pool' },
    visits: [['Bali Safari', 'Animals by safari bus, then the rides'], ['Tegallalang rice terraces', 'Short walk among green steps'], ['Bali Bird Park', 'Parrots, pelicans and easy paths']],
    eat: [['Byrdhouse Beach Club, Sanur', 'On the beach, with kids’ activities'], ['Shotgun Social, Sanur', 'Room to play, face painting on Sundays'], ['Pier Eight, Sanur', 'Play area on the sand']],
    days: ['Early flight, long travel day', 'Land close to midnight', 'Sleep in, pool day', 'Sanur beach and seaside path', 'Bali Bird Park', 'Pool and beach', 'Bali Safari', 'Slow pool day', 'Tegallalang rice terraces and Ubud', 'Beach day, dinner on the sand', 'Bikes along the sea path', 'Tanah Lot temple at sunset', 'Pool day, early night', 'Last beach day, pack', 'Fly home'],
    june: { temp: 30, rain: 3, sea: 27 },
  },
  {
    id: 'kefalonia', name: 'Kefalonia', country: 'Greece', style: 'Apartment near the beach', art: 'kefalonia', town: 'Kefalonia',
    code: 'EFL', tz: 7, late: 1, when: 'The 21st is the cheapest of the three days.',
    best: 'Boat in a cave lake, sea turtles, blue bays',
    catch: 'Flights and stays are over budget, you need a car',
    flights: [
      { id: 'lh-efl', n: 'Lufthansa and Discover, 1 stop', p: 1901, h: 13.1, s: 1, d: ['2027-06-21', '2027-07-05'] },
      { id: 'ac-efl', n: 'Air Canada and Discover, 1 stop', p: 1980, h: 12.4, s: 1, d: ['2027-06-20', '2027-07-04'] },
    ],
    stays: [
      { id: 'metaxatos', town: 'Lassi Kefalonia', q: 'Metaxatos Apartments', n: 'Metaxatos, family room, pool, playground', note: 'Free cancellation until 31 May. One room of 30 m², beach a 5-minute walk.', p: 2806, score: 9.0, r: { kids: 7 }, why: { kids: 'Playground on site, turtles in the harbour' } },
      { id: 'natalie', town: 'Skala Kefalonia', n: 'Natalie’s Hotel, family studio, pool', q: 'Natalie\'s Hotel', note: 'Free cancellation until 31 May. Small studio, beach an 8-minute walk.', p: 3214, score: 8.8, r: {} },
      { id: 'despina', town: 'Lassi Kefalonia', q: 'Despina Studios and Apartments', n: 'Despina, 2 bedrooms, sea view, no pool', note: 'Free cancellation until 20 June. The beach is an 8-minute walk.', p: 3406, score: 9.5, r: { pool: 0 }, why: { pool: 'No pool' } },
      { id: 'ville', air: '1178943037293340444', n: 'Villehardouin farm, apartment, 300 m from beach', note: 'Only 6 reviews so far. Free cancellation until 22 May. Near the airport.', p: 2949, score: 5, r: {} },
      { id: 'elaion', air: '17118353', n: 'Elaion, 2 bedrooms, sea view, shared pool', note: 'Free cancellation until 22 May. You drive to the beach.', p: 3024, score: 4.94, r: { beach: 7 }, why: { beach: 'Short drive to sandy beaches' } },
    ],
    cost: { food: [1800, 'Tavernas most nights'], act: [420, 'Cave boats, a day at sea'], local: [1000, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 6, weather: 9, visits: 8, security: 9, beach: 9, pool: 7 },
    why: { food: 'Fresh fish and simple taverna cooking', kids: 'Turtles, caves and beaches, no kids’ club', weather: '27°C, about 2 rainy days in 15', visits: 'Cave lake, turtles, cliff villages', security: 'Canada: normal precautions', beach: 'Sandy and calm near Lassi and Skala', pool: 'Shared pool' },
    visits: [['Melissani cave', 'Row across a blue underground lake'], ['Antisamos beach', 'Clear bay, 10 minutes from the cave'], ['Myrtos viewpoint', 'The famous bay, best seen from above']],
    eat: [['Nefeli, Lassi', 'A favourite of families with kids'], ['Phaedra, Lassi', 'Prawns, stuffed aubergine, vine leaves'], ['Sto Psito, Lassi', 'Greek food with a view']],
    days: ['Overnight flight', 'Land late in the afternoon, early night', 'Beach and pool', 'Turtles in Argostoli harbour', 'Makris Gialos beach', 'Melissani cave, swim at Antisamos', 'Slow pool day', 'Myrtos viewpoint and Assos village', 'Beach day', 'Boat day', 'Pool, taverna by the sea', 'Fiskardo harbour, ice cream', 'Skala’s long beach', 'Last beach day, pack', 'Fly home'],
    june: { temp: 27, rain: 2, sea: 22 },
  },
  {
    id: 'agadir', guide: 'https://keduo.github.io/june-trip/morocco.html', name: 'Agadir', country: 'Morocco', style: 'Apartment with pool near the beach', art: 'agadir', town: 'Agadir',
    code: 'AGA', tz: 5, late: 1, when: 'The nonstop leaves on the 21st and lands at 5 am.',
    best: 'Nonstop flight, cheap food and almost no rain',
    catch: 'The sea is cool, about 20°C',
    flights: [
      { id: 'ts-aga', n: 'Air Transat, nonstop, checked bags included', p: 1324, h: 7.1, s: 0, d: ['2027-06-21', '2027-07-06'], ts: 1 },
      { id: 'ts-aga-3', n: 'Air Transat, nonstop, 3 days shorter', p: 1384, h: 7.1, s: 0, d: ['2027-06-21', '2027-07-03'], ts: 1 },
      { id: 'ts-ibero', n: 'Air Transat, nonstop, checked bags included', p: 0, pack: 1, h: 7.1, s: 0, d: ['2027-06-21', '2027-07-06'] },
      { id: 'at-aga', n: 'Royal Air Maroc, night flight, 1 stop', p: 1443, h: 9.4, s: 1, d: ['2027-06-21', '2027-07-05'] },
      { id: 'at-aga-day', n: 'Royal Air Maroc, day flight, 1 long stop', p: 1443, h: 15.5, s: 1, d: ['2027-06-21', '2027-07-05'] },
    ],
    stays: [
      { id: 'chic', air: '1377595878190480408', n: 'Sea-view apartment, 2 bedrooms, shared pool', note: 'Free cancellation until 22 May. New and modern, a 5-minute walk from the beach. One bathroom.', p: 2265, score: 4.89, r: { beach: 8, pool: 8 },
        style: 'Modern sea-view apartment near the beach', best: 'Beach and good restaurants on foot', why: { food: 'Good restaurants on foot, sushi and pizza by taxi', beach: 'Five minutes on foot, long and sandy, but cool water', pool: 'Shared pool, loved by a family with kids' },
        eat: [['Zanzibar Restaurant, Agadir', 'Terrace, 4.6 on Google, about 230 m away'], ['Clay Oven, Agadir', 'Indian, 4.8 on Google, about 670 m away'], ['Frank’s Burgers Sonaba, Agadir', 'Burgers, 4.7 on Google, about 950 m away'], ['Been Gogh, Agadir', '4.7 on Google, about 1 km away'], ['Da Celsi, Agadir', 'Italian with a sea-view terrace, by taxi'], ['La Médina d’Agadir', 'Dinner beside a big playground']] },
      { id: 'argane', air: '1434173712553405756', n: 'Argane apartment, 2 bedrooms, shared pool', note: 'Free cancellation until 20 June. The beach is 900 m away.', p: 1278, score: 4.93, r: {} },
      { id: 'ibero-argane', air: '1434173712553405756', q: 'Iberostar Waves Founty Beach', nights: 7, n: 'Iberostar Founty Beach + Argane apartment', note: 'Free cancellation, the resort until 16 June. The resort is on the beach, its guests give 8.3.', p: 4058, score: 4.93, r: { kids: 9, beach: 8 },
        style: '7 nights resort, 7 nights Airbnb', best: 'Kids’ club and meals first, then the town', c: { food: [550, 'Included at the resort, then local places'], local: [300, 'Taxis, airport transfers'] }, why: { kids: 'Kids’ club for a week, then Crocoparc and slides', beach: 'On the sand for 7 nights, cool water' }, days: ['Overnight flight, nonstop', 'Land at 5 am, nap, pool', 'First beach day', 'Crocoparc', 'Camel ride by the sea', 'Cable car to the old fort', 'Pool and beach', 'Easy day by the sea', 'Move to the Airbnb, playground dinner', 'Danialand water park', 'Souk El Had market and Medina Polizzi', 'Taghazout beach and pizza', 'Paradise Valley with a driver', 'Play park, dinner at the marina', 'Last swim, pack, fly home at dawn on the 6th'] },
      { id: 'palais-argane', air: '1434173712553405756', q: 'Pickalbatros Palais des Roses', nights: 7, n: 'Palais des Roses + Argane apartment', note: 'Free cancellation, the resort until 18 June. Water slides for kids, its guests give 8.9.', p: 5606, score: 4.93, r: { kids: 10, beach: 8, pool: 9 },
        style: '7 nights resort, 7 nights Airbnb', best: 'Kids’ club and meals first, then the town', c: { food: [550, 'Included at the resort, then local places'], local: [300, 'Taxis, airport transfers'] }, why: { kids: 'Kids’ water park and club for a week', pool: 'Kids’ slides, then a shared pool' }, days: ['Overnight flight, nonstop', 'Land at 5 am, nap, pool', 'First beach day', 'Crocoparc', 'Camel ride by the sea', 'Cable car to the old fort', 'Pool and beach', 'Easy day by the sea', 'Move to the Airbnb, playground dinner', 'Danialand water park', 'Souk El Had market and Medina Polizzi', 'Taghazout beach and pizza', 'Paradise Valley with a driver', 'Play park, dinner at the marina', 'Last swim, pack, fly home at dawn on the 6th'] },
      { id: 'ibero-pack', pack: 1, d: ['2027-06-21', '2027-07-06'], url: 'https://www.transat.com/en-CA/hotels/iberostar-waves-founty-beach?search=package&origin=YUL&date=2027-06-21&duration=13-15&childrenAges=5,5', n: 'Iberostar Founty Beach, 14 nights with flights', note: 'Flights, meals and airport transfers included. Sale until 3 January. Not refundable. Its guests give 8.3 out of 10.', p: 11316, r: { kids: 9, beach: 8, food: 7 },
        style: '14 nights all-inclusive, with flights', best: 'One price for flights, resort and meals', catch: 'Same buffet for two weeks, and a cool sea', c: { food: [100, 'Included at the resort, plus a few meals out'], local: [290, 'Taxis for outings, hotel tax paid there'] }, why: { food: 'All included, but the same buffet for two weeks', kids: 'Kids’ club for two weeks, then Crocoparc and slides', beach: 'On the sand, cool water' }, days: ['Overnight flight, nonstop', 'Land at 5 am, nap, pool', 'First beach day', 'Crocoparc', 'Camel ride by the sea', 'Cable car to the old fort', 'Pool and beach', 'Easy day by the sea', 'Playground dinner in town', 'Danialand water park', 'Souk El Had market and Medina Polizzi', 'Taghazout beach and pizza', 'Paradise Valley with a driver', 'Play park, dinner at the marina', 'Last swim, pack, fly home at dawn on the 6th'] },
      { id: 'bijou', air: '1487546103149588945', n: 'Le Bijou, 2 bedrooms, terrace, 2 shared pools', note: 'Free cancellation until 20 June. The beach is a 15-minute walk.', p: 2352, score: 4.98, r: { pool: 8 }, why: { pool: 'Two shared pools' } },
      { id: 'lbait', q: 'B-LBAIT Agadir Morning light for Family', n: 'B-LBAIT, 2 bedrooms, 2 bathrooms, shared pool', note: 'Free cancellation until 6 June. The beach is 1.7 km away.', p: 2125, score: 9.4, r: { beach: 6 }, why: { beach: 'Short taxi ride to the beach' } },
      { id: 'founty', q: 'residence agadir bay founty', n: 'Agadir Bay Founty, 2 bedrooms, shared pool', note: 'Free cancellation. In the beach district. Booked from the 21st, so it is ready at 5 am.', p: 2243, score: 9.2, late: 0, r: {} },
    ],
    cost: { food: [1100, 'Eating out is cheap'], act: [450, 'Water park, Crocoparc, cable car, day trips'], local: [350, 'Taxis, airport transfers'], extra: [340, 'Seats, insurance, phone data'] },
    rate: { food: 8, kids: 8, weather: 8, visits: 8, security: 6, beach: 7, pool: 7 },
    why: { food: 'Fresh fish, Italian by the sea, sushi', kids: 'Water park, crocodiles, camels, a long beach', weather: '25°C, almost no rain, some hazy mornings', visits: 'Crocoparc, old fort, fishing village', security: 'Canada: high caution in all of Morocco', beach: 'Long and sandy, but cool water and some waves', pool: 'Shared pool' },
    visits: [['Crocoparc', 'Crocodiles, giant tortoises and a play area'], ['Taghazout', 'Blue boats and beach cafés'], ['Agadir Oufella', 'Cable car up to the old fort'], ['Danialand Aquapark', 'Water slides, pools and a lazy river'], ['Parkids, Agadir', 'Indoor play park up to age 12, with a café']],
    eat: [['Da Celsi, Agadir', 'Italian with a sea-view terrace'], ['Mister Fish, Agadir', 'Seafood platters to share'], ['La Médina d’Agadir', 'Dinner beside a big playground']],
    days: ['Overnight flight, nonstop', 'Land at 5 am, nap, pool, early night', 'Slow beach day, pizza by the sea', 'Crocoparc', 'Danialand water park', 'Cable car to the old fort', 'Taghazout village and beach', 'Beach day, camel ride', 'Pool, dinner at the marina', 'Souk El Had market, fruit and spices', 'Paradise Valley pools with a driver', 'Beach day', 'Pool day, playground dinner', 'Beach day, ice cream', 'Last swim, pack, fly home at dawn on the 6th'],
    june: { temp: 25, rain: 0, sea: 20 },
  },
  {
    id: 'hammamet', name: 'Hammamet', country: 'Tunisia', style: 'Apartment 100 m from the beach', art: 'hammamet', town: 'Hammamet',
    code: 'TUN', tz: 5, late: 1, when: 'The 21st is cheaper than the 19th.',
    best: 'Sandy beach, very cheap meals, zoo and rides',
    catch: 'One stop in Algiers, then an hour by road',
    flights: [
      { id: 'ah-tun', n: 'Air Algérie, 1 stop', p: 1464, h: 11.3, s: 1, d: ['2027-06-21', '2027-07-05'] },
      { id: 'at-tun', n: 'Royal Air Maroc, 1 stop', p: 1564, h: 14.3, s: 1, d: ['2027-06-21', '2027-07-05'] },
      { id: 'tu-tun', n: 'Tunisair, nonstop, lands at 4 am', p: 1915, h: 8.3, s: 0, d: ['2027-06-21', '2027-07-05'] },
    ],
    stays: [
      { id: 'ali', air: '1404287167227692933', n: 'Yasmine apartment, 2 bedrooms, sea view, pool', note: 'Free cancellation until 20 June. 100 m from the beach. Some music on weekend nights.', p: 2004, score: 5, r: { pool: 8 }, why: { pool: 'Shared pool and a kids’ pool' } },
      { id: 'reina', air: '1124103733858286450', n: 'Villa Reina, 3 bedrooms, private pool', note: 'Free cancellation until 22 May. On a quiet street near the beach.', p: 2658, score: 4.85, r: { pool: 10, beach: 8 }, why: { pool: 'Your own private pool', beach: 'Sandy beach close by' } },
      { id: 'smart', n: 'Luxe Bord de Mer, 1 bedroom, on the beach, pool', q: 'Luxe Bord de Mer Smart Stay', note: 'Free cancellation until 18 June. The kids sleep in the living room.', p: 2047, score: 8.7, r: {} },
      { id: 'atrium', n: 'L’Atrium Yasmine, all-inclusive, 2 rooms', q: "L'Atrium Yasmine", note: 'Free cancellation until 14 June. By the beach, kids’ club.', p: 5024, score: 8.3, r: { food: 6, kids: 9, visits: 7, pool: 8 },
        c: { food: [120, 'Meals are included, airport snacks'] },
        why: { food: 'Hotel buffets', kids: 'Kids’ club, zoo and rides nearby', pool: 'Hotel pools' } },
    ],
    cost: { food: [900, 'Eating out is very cheap'], act: [400, 'Zoo, rides, a day trip'], local: [450, 'Airport transfers, taxis'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 7, kids: 8, weather: 9, visits: 8, security: 6, beach: 9, pool: 7 },
    why: { food: 'Grilled fish, couscous, good bread', kids: 'Zoo, water slides and rides', weather: '29°C, about 1 rainy day in 15', visits: 'Zoo, seaside fort, blue village', security: 'Canada: high caution in all of Tunisia', beach: 'Long, sandy and shallow', pool: 'Shared pool' },
    visits: [['Friguia Park', 'About 400 animals and a sea lion show'], ['Hammamet kasbah', 'Walk the fort walls above the sea'], ['Sidi Bou Said', 'Blue and white village on a cliff']],
    eat: [['Chez Achour, Hammamet', 'Fresh fish under fig trees'], ['La Bella Marina, Hammamet', 'Good-value seafood by the port'], ['Le Barberousse, Hammamet', 'In the old town walls, costs more']],
    days: ['Afternoon flight', 'Land in the morning, beach, early night', 'Beach and pool', 'Old town and kasbah', 'Friguia Park zoo', 'Slow pool day', 'Carthage Land rides and slides', 'Beach day', 'Sidi Bou Said and Carthage', 'Pool, ice cream at the marina', 'Beach day', 'Pirate boat trip', 'Pool day, seafood dinner', 'Last beach day, pack', 'Fly home'],
    june: { temp: 29, rain: 1, sea: 23 },
  },
  {
    id: 'prague', name: 'Prague', country: 'Czech Republic', style: 'City apartment, no beach', art: 'prague', town: 'Prague',
    code: 'PRG', tz: 6, late: 1, when: 'We only checked these dates.',
    best: 'Fairy-tale city, great zoo, meals at fair prices',
    catch: 'No beach, and more rain than the others',
    flights: [
      { id: 'kl-prg', n: 'KLM, 1 stop', p: 1437, h: 10.4, s: 1 },
      { id: 'ba-prg', n: 'British Airways, 1 stop', p: 1361, h: 13.6, s: 1 },
    ],
    stays: [
      { id: 'hawaii', n: 'Holiday Home Hawaii Style, 3 small bedrooms, pool', q: 'Holiday Home Hawaii Style by Interhome', note: 'Free cancellation until 21 April. Small house, 12 km from the centre.', p: 2518, score: 9.0, r: { pool: 7 }, why: { pool: 'Outdoor pool' } },
      { id: 'holes', air: '20867562', n: 'Holešovice apartment, 2 bedrooms, near the park', note: 'Free cancellation until 15 June. Close to the centre.', p: 2251, score: 4.86, r: {} },
      { id: 'sunny', air: '1350773121521061026', n: 'Sunny house, 2 bedrooms, fenced garden', note: 'Free cancellation until 21 May. The centre is 15 to 20 minutes by tram.', p: 2220, score: 4.9, r: {} },
      { id: 'garden', air: '1669544772427801823', n: 'Family house, 3 bedrooms, pool, trampoline', note: 'Free cancellation until 19 June. Outside the centre, bus nearby.', p: 4079, score: 4.94, r: { kids: 9, pool: 8 }, why: { kids: 'Trampoline, sandbox and toys at home, great zoo', pool: 'Your own garden pool' } },
      { id: 'kolbenova', n: 'Kolbenova Comfort Stay, 2 bedrooms, balcony', note: 'Free cancellation until 6 June. Near the metro.', p: 2413, score: 9.8, r: {} },
      { id: 'pyramida', q: 'OREA Hotel Pyramida Praha', n: 'Hotel Pyramida, family room, pool, breakfast', note: 'Cheapest rate, no refund. Near the castle.', p: 4431, score: 9.1, r: { pool: 7 },
        c: { food: [1350, 'Breakfast is included'] }, why: { pool: 'Hotel pool' } },
    ],
    cost: { food: [1700, 'Dinners out, breakfast at home'], act: [700, 'Zoo, castle, trains, water park'], local: [250, 'Trams, metro, airport ride'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 7, kids: 8, weather: 6, visits: 9, security: 9, beach: 0, pool: 2 },
    why: { food: 'Schnitzel, dumplings, sweet pastries', kids: 'Great zoo, mini tram, playgrounds everywhere', weather: '26°C, about 6 rainy days in 15', visits: 'Zoo, castle, mirror maze, boats', security: 'Canada: normal precautions', beach: 'No sea', pool: 'No pool in this stay' },
    visits: [['Prague Zoo', 'Elephants, a chairlift and a mini tram for kids'], ['Petřín hill', 'Ride the funicular up to a mirror maze'], ['Old Town Square', 'Watch the old clock, then a pastry']],
    eat: [['Vozovna Stromovka', 'In a big park, right beside a playground'], ['Kulaťák, Dejvice', 'Czech classics, with a small play yard'], ['Lokál Blok, Smíchov', 'Czech pub with a kids’ corner']],
    days: ['Overnight flight', 'Land, park and playground, early night', 'Old Town Square and the clock', 'Prague Zoo', 'Slow morning, Stromovka park', 'Funicular and mirror maze', 'Boat ride on the river', 'Prague Castle and its gardens', 'Water park day', 'Model trains, then a pastry', 'Train to Karlštejn castle', 'Slow day, playgrounds', 'Back to the zoo, or a museum if it rains', 'Last walk on Charles Bridge, pack', 'Fly home'],
    june: { temp: 26, rain: 6 },
  },
  {
    id: 'provence', name: 'South of France', country: 'France', style: 'Apartment with pool by the sea', art: 'provence', town: 'La Ciotat',
    code: 'MRS', tz: 6, late: 1, when: 'We only checked these dates.',
    best: 'Great food, turquoise coves, pretty small ports',
    catch: 'Costs more, and you need a car',
    flights: [
      { id: 'af-mrs', n: 'Air France to Marseille, 1 stop, then drive', p: 1208, h: 10.7, s: 1 },
      { id: 'ts-mrs', n: 'Air Transat to Marseille, nonstop, then drive', p: 1323, h: 8.3, s: 0 },
    ],
    stays: [
      { id: 'liouquet', q: 'T2 Le Liouquet 117', n: 'Le Liouquet 117, 1 bedroom, pool, near a cove', note: 'Only 5 reviews so far. Free cancellation until 6 June. The kids sleep on a sofa bed.', p: 2724, score: 9.2, r: {} },
      { id: 'cindy', air: '712672059402371180', n: 'La Ciotat apartment, 2 bedrooms, big terrace, pool', note: 'Free cancellation until 15 June. Walk or bike to the beaches.', p: 3241, score: 4.83, r: {} },
      { id: 'violette', air: '1466702185480324396', n: 'Villa apartment, 2 bedrooms, sea view, pool', note: 'Free cancellation until 21 May. Big terrace in the greenery.', p: 4482, score: 5, r: {} },
      { id: 'esperance', q: 'Villa ESPERANCE appartement entier T2', n: 'Villa Espérance, 2 bedrooms, garden, pool', note: 'Free cancellation until 19 June.', p: 4557, score: 9.5, r: {} },
    ],
    cost: { food: [2300, 'Dinners out, breakfast and lunch at home'], act: [450, 'Boat to the coves, island, water park'], local: [1000, 'Car for 2 weeks, tolls, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 9, kids: 7, weather: 9, visits: 9, security: 8, beach: 7, pool: 7 },
    why: { food: 'Fresh fish, markets, the best bakeries', kids: 'Beaches, boats, water park and rides nearby', weather: '28°C, about 2 rainy days in 15', visits: 'Turquoise coves, an island, hill villages', security: 'Canada: high caution, terrorism threat', beach: 'Sandy town beaches, a walk or bike ride', pool: 'Shared pool' },
    visits: [['The Calanques', 'Boat trip to turquoise coves'], ['Cassis', 'Small port, beach and ice cream'], ['Île Verte', 'Ten minutes by boat, swim and picnic']],
    eat: [['La Cantine Ciotadenne, La Ciotat', 'On the old port, with a kids’ menu'], ['Le Golfe chez Marius, La Ciotat', 'Fish and ice cream, playground across the street'], ['Les Minots, La Ciotat', 'Relaxed terrace on the old port']],
    days: ['Overnight flight', 'Land, drive to the coast, early night', 'Beach and merry-go-round', 'Old port and market', 'Boat to the Calanques', 'Slow pool day', 'Cassis, beach and ice cream', 'Boat to Île Verte, picnic', 'Beach day', 'OK Corral rides', 'Le Castellet hill village', 'Pool day, dinner at the port', 'Aqualand water park', 'Last beach day, pack', 'Fly home'],
    june: { temp: 28, rain: 2, sea: 23 },
  },
  {
    id: 'cabo', name: 'Los Cabos', country: 'Mexico', style: 'Apartment with pool', art: 'cabo', town: 'San José del Cabo',
    code: 'SJD', tz: -3, late: 0, when: 'We only checked these dates.',
    best: 'Dry, sunny June with great food and low prices',
    catch: 'Strong waves on many beaches, so choose the calm bays',
    flights: [
      { id: 'ac-sjd', n: 'Air Canada and United, 1 stop', p: 1057, h: 8.9, s: 1 },
      { id: 'am-sjd', n: 'Aeromexico, 1 stop, lands late', p: 1077, h: 14.1, s: 1 },
    ],
    stays: [
      { id: 'sm', n: 'SM Apartments, 2 bedrooms, pool', q: 'SM Apartments', note: 'Free cancellation until 17 June. 8-minute walk to the beach, but swim at the calm bays.', p: 1303, score: 8.8, r: {} },
      { id: 'hacienda', air: '1453031081576513284', n: 'Hacienda los Cabos, 2 bedrooms, 3 pools', note: 'Free cancellation until 20 May. Second floor, no elevator.', p: 2088, score: 4.89, r: { pool: 8 }, why: { pool: 'Three shared pools' } },
      { id: 'mariamar', n: 'MariaMar Suites, sea view, breakfast', note: 'Free cancellation until 16 June. 1 bedroom, the kids sleep on a sofa bed.', p: 3014, score: 8.8, r: {}, c: { food: [2000, 'Breakfast is included'] } },
      { id: 'condo', q: 'Condo a 8 min del centro histórico', n: 'Condo near the old town, 2 bedrooms, playground', note: 'Free cancellation until 14 June. You drive to the beach.', p: 2975, score: 9.4, r: { kids: 7 }, why: { kids: 'Playground on site, boats and calm bays' } },
      { id: 'jolla', air: '614331575693207998', n: 'La Jolla, 2 bedrooms, on the beach, big pools', note: 'Only part of the price is refunded, until 12 June.', p: 3361, score: 4.85, r: { beach: 7, pool: 8 }, why: { beach: 'Right outside, but often too rough to swim', pool: 'Shared pool by the beach' } },
    ],
    cost: { food: [2400, 'Dinners out, breakfast and lunch at home'], act: [700, 'Boat to the Arch, snorkelling, farm workshop'], local: [800, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 6, weather: 9, visits: 8, security: 6, beach: 6, pool: 7 },
    why: { food: 'Fish tacos, farm restaurants, easy for kids', kids: 'Boats, calm bays, farm workshops, no kids’ club', weather: '32°C, about 1 rainy day in 15', visits: 'Sea lions, snorkelling, old San José', security: 'Canada: high caution, but not a zone to avoid', beach: 'Calm bays by car, many others are too rough', pool: 'Shared pool' },
    visits: [['The Arch', 'Boat ride past the rocks and sea lions'], ['Santa María beach', 'Calm bay with fish, bring water shoes'], ['San José plaza', 'Ice cream and an evening walk']],
    eat: [['Flora’s Field Kitchen, San José', 'On a farm, with art workshops for kids 3 to 11'], ['Entorno Baja Beer Garden, San José', 'Big outdoor space with a play area'], ['Habanero’s, San José', 'Easy family dinner']],
    days: ['Fly, pool, early night', 'Slow pool day', 'Palmilla beach, calm water', 'San José plaza and ice cream', 'Boat to the Arch and sea lions', 'Pool day', 'Snorkel at Santa María beach', 'Flora Farms workshop and lunch', 'Slow morning, estuary birds', 'Chileno beach', 'Pool day, taco night', 'Glass-bottom boat', 'Back to your favourite beach', 'Last swim, pack', 'Fly home'],
    june: { temp: 32, rain: 1, sea: 28 },
  },
  {
    id: 'cyprus', name: 'Protaras', country: 'Cyprus', style: 'Apartment with pool', art: 'cyprus', town: 'Protaras',
    code: 'LCA', tz: 7, late: 1, when: 'We only checked these dates.',
    best: 'Almost no rain, warm shallow sea, huge water park',
    catch: 'Long trip with one stop',
    flights: [
      { id: 'ba-lca', n: 'British Airways to Larnaca, 1 stop, then drive', p: 1450, h: 14.6, s: 1 },
    ],
    stays: [
      { id: 'paradiso', air: '842439162885531803', n: 'Casa Paradiso, 2 bedrooms, pool', note: 'Free cancellation until 21 May. The beach is 950 m away.', p: 1572, score: 4.85, r: {} },
      { id: 'kyklades', n: 'Déjà Blue Kyklades, 2 bedrooms, pool, playground', q: 'Déjà Blue Kyklades BC7', note: 'Free cancellation until 9 May.', p: 2458, score: 9.5, r: {} },
      { id: 'flouressia', q: 'Flouressia Gardens', n: 'Flouressia Gardens, 1 bedroom, pool, near the beach', note: 'Free cancellation until 6 June. The beach is 200 m away.', p: 2791, score: 9.3, r: { beach: 9 }, why: { beach: '3-minute walk, warm and shallow' } },
      { id: 'stylish', air: '618618320923054677', n: 'Stylish apartment, 2 bedrooms, resort pool', note: 'Free cancellation until 21 May. The beach is a 10 to 15-minute walk.', p: 2610, score: 4.95, r: {} },
    ],
    cost: { food: [2100, 'Dinners out, breakfast and lunch at home'], act: [500, 'Water park, boat, aquarium'], local: [750, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 8, weather: 9, visits: 8, security: 9, beach: 8, pool: 7 },
    why: { food: 'Grilled fish, meze to share, fresh fruit', kids: 'Taverns with playgrounds, a giant water park', weather: '31°C, almost no rain', visits: 'Sea caves, water park, turtles by boat', security: 'Canada: normal precautions, high caution in the north', beach: 'Soft sand and warm, shallow water', pool: 'Shared pool' },
    visits: [['WaterWorld', 'Huge water park with an ancient Greek theme'], ['Cape Greco', 'Easy walk to cliffs and sea caves'], ['Fig Tree Bay', 'Swim, build castles, watch the boats']],
    eat: [['Poseidonio Tavern, Protaras', 'Greek food with a big playground'], ['Kartanas Meze Tavern, Protaras', 'Little plates to share, good with kids'], ['Andama Tavern, Protaras', 'Easy family dinner']],
    days: ['Overnight flight', 'Land late, sleep', 'Pool and beach', 'Fig Tree Bay', 'Tavern with a playground', 'Cape Greco sea caves', 'Pool day', 'WaterWorld water park', 'Slow beach day', 'Boat trip', 'Ocean aquarium', 'Pool day', 'Konnos Bay', 'Last beach day, pack', 'Fly home'],
    june: { temp: 31, rain: 0, sea: 27 },
  },
  {
    id: 'orlando', name: 'Orlando, no Disney', country: 'Florida', style: 'Condo with water park, no beach', art: 'orlando', town: 'Kissimmee',
    code: 'MCO', tz: 0, late: 0, when: 'We only checked these dates.',
    best: 'Short direct flight, and a water park at home',
    catch: 'Hot, with a storm most afternoons',
    flights: [
      { id: 'ac-mco', n: 'Air Canada, nonstop', p: 679, h: 3.8, s: 0 },
    ],
    stays: [
      { id: 'storey404', air: '714438244263931354', n: 'Storey Lake 404, 2 bedrooms, water park', note: 'Free cancellation until 14 June. $200 damage deposit, given back.', p: 3214, score: 4.77, r: {} },
      { id: 'storey401', air: '48700500', n: 'Storey Lake 401, 2 bedrooms, water park', note: 'Free cancellation until 20 May.', p: 3599, score: 4.95, r: {} },
    ],
    cost: { food: [2700, 'Groceries, a few dinners out, tips'], act: [1000, 'Space centre, Gatorland, airboat'], local: [1000, 'Car for 2 weeks, gas, parking'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 6, kids: 9, weather: 5, visits: 8, security: 9, beach: 0, pool: 10 },
    why: { food: 'Easy for kids, but tips and tax add up', kids: 'Slides, lazy river and splash park at home', weather: '32°C, storms on about 11 days in 15', visits: 'Rockets, alligators, airboats', security: 'Canada: normal precautions', beach: 'No sea nearby', pool: 'Lazy river, slides and a splash park' },
    visits: [['Kennedy Space Center', 'Real rockets, about an hour by car'], ['Boggy Creek airboats', 'Fast boat ride to spot alligators'], ['Shingle Creek park', 'Free trails under mossy trees']],
    eat: [['Big John’s Rockin’ BBQ, Kissimmee', 'By the lake, across from a playground'], ['Joe’s Crab Shack, Kissimmee', 'Seafood with a playground'], ['Storey Lake tiki bar', 'Snacks right by the pool']],
    days: ['Fly, first swim', 'Water park at home', 'Gatorland', 'Lazy river day', 'Kennedy Space Center', 'Slow day, mini golf', 'Airboat ride', 'Water park at home', 'Lakefront playground and BBQ', 'Rides at Fun Spot', 'Pool day', 'Shingle Creek park', 'Old Town evening', 'Last slides, pack', 'Fly home'],
    june: { temp: 32, rain: 11 },
  },
  {
    id: 'azores', name: 'Azores', country: 'Portugal', style: 'Apartment with pool', art: 'azores', town: 'Ponta Delgada',
    code: 'PDL', tz: 4, late: 1, when: 'The 21st costs about $300 more.',
    best: 'Direct flight to volcanoes, crater lakes and hot springs',
    catch: 'Mild weather, not a hot beach holiday',
    flights: [
      { id: 's4-pdl', n: 'Azores Airlines, nonstop', p: 1179, h: 5.7, s: 0, d: ['2027-06-19', '2027-07-03'] },
    ],
    stays: [
      { id: 'barao', q: 'Casa Barão das Laranjeiras', n: 'Casa Barão, 2 rooms, pool, hot tub, game room', note: 'Free cancellation until 20 May. You share the kitchen.', p: 3311, score: 8.6, r: {} },
      { id: 'marta', air: '1172662273495735319', n: 'Vila Marta, 2 bedrooms, pool', note: 'Free cancellation until 20 May. In Ponta Garça.', p: 3391, score: 4.83, r: {} },
      { id: 'vilafranca', air: '992568144440439016', n: 'Vila Franca house, pool with ocean view', note: 'Free cancellation until 20 May.', p: 4704, score: 4.95, r: { pool: 8 }, why: { pool: 'Quiet pool with an ocean view' } },
      { id: 'casado', air: '19343075', n: 'Casa do Ó, 2 bedrooms, pool, near the beach', note: 'Only part of the price is refundable. The beach is 200 m away.', p: 4742, score: 4.95, r: { beach: 7 }, why: { beach: '3-minute walk, dark sand' } },
    ],
    cost: { food: [1900, 'Dinners out, breakfast and lunch at home'], act: [500, 'Whale boat, hot springs, gardens'], local: [1100, 'Car for 2 weeks, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 8, kids: 6, weather: 5, visits: 10, security: 9, beach: 5, pool: 6 },
    why: { food: 'Great steak, fish, cheese and pineapple', kids: 'Nature and pools, few kids’ attractions', weather: '22°C, about 6 rainy days in 15', visits: 'Crater lakes, hot springs, whales', security: 'Canada: normal precautions', beach: 'Dark sand, cool sea', pool: 'Shared pool' },
    visits: [['Furnas', 'Steaming ground and food cooked by the volcano'], ['Terra Nostra garden', 'Animal hedges and a warm orange pool'], ['Sete Cidades', 'Two lakes in a giant crater']],
    eat: [['Tony’s, Furnas', 'Stew cooked in the volcano, book ahead'], ['Associação Agrícola, near Ribeira Grande', 'The island’s famous steaks'], ['A Tasca, Ponta Delgada', 'Little plates to share, go early']],
    days: ['Evening flight', 'Land, pool, early night', 'Ponta Delgada old town', 'Sete Cidades lakes', 'Pool day', 'Furnas and volcano stew', 'Whale watching boat', 'Slow day, pineapple farm', 'Terra Nostra garden', 'Beach day', 'Tea plantation', 'Pool day', 'Hot waterfall walk', 'Last swim, pack', 'Fly home'],
    june: { temp: 22, rain: 6, sea: 21 },
  },
  {
    id: 'garda', name: 'Lake Garda', country: 'Italy', style: 'Holiday park with pools', art: 'garda', town: 'Lazise',
    code: 'MXP', tz: 6, late: 1, when: 'We only checked these dates.',
    best: 'Lake, pools, pizza and theme parks close together',
    catch: 'Costs more, and the beaches are pebbly',
    flights: [
      { id: 'af-mxp', n: 'Air France to Milan, 1 stop, then drive', p: 1345, h: 11.5, s: 1 },
      { id: 'ac-mxp', n: 'Air Canada to Milan, nonstop, then drive', p: 1470, h: 9.3, s: 0 },
    ],
    stays: [
      { id: 'belvedere', q: 'Camping Belvedere', n: 'Camping Belvedere, mobile home, 2 bedrooms, pool', note: 'Free cancellation until 13 June. Playground and shows.', p: 3609, score: 8.6, r: {} },
      { id: 'peschiera', q: 'Campeggio del Garda', town: 'Peschiera del Garda', n: 'Campeggio del Garda, mobile home, on the lake', note: 'Free cancellation until 17 June. 5-minute drive to Gardaland.', p: 4207, score: 8.7, r: { beach: 6 }, why: { beach: 'On the lake, pebbles' } },
      { id: 'fossalta', q: 'Camping Fossalta', n: 'Camping Fossalta, mobile home, by the lake', note: 'Free cancellation until 21 May. A water park is a 3-minute walk away.', p: 4186, score: 9.1, r: { beach: 6 }, why: { beach: 'On the lake, pebbles' } },
      { id: 'stellina', air: '50671493', n: 'Stellina, 2 bedrooms, shared pool', note: 'Free cancellation until 21 May. The lake is a 12-minute walk.', p: 4489, score: 4.93, r: { pool: 7 }, why: { pool: 'Shared pool' } },
    ],
    cost: { food: [2200, 'Dinners out, breakfast and lunch at home'], act: [650, 'Gardaland, water park, boats'], local: [1000, 'Car for 2 weeks, tolls, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 9, kids: 9, weather: 8, visits: 9, security: 8, beach: 5, pool: 8 },
    why: { food: 'Pizza, pasta and gelato every day', kids: 'Theme park, water parks, playground on site', weather: '30°C, about 4 rainy days in 15', visits: 'Castles, boats, small lake towns', security: 'Canada: high caution, terrorism threat', beach: 'Lake beaches with pebbles, no sea', pool: 'Pool on site' },
    visits: [['Gardaland', 'Big theme park with rides for small kids'], ['Sirmione', 'Castle in the water, boats and gelato'], ['Sirmione waterfront', 'Gelato by the water, look for swans']],
    eat: [['Pizzeria Al Canal, Peschiera', 'Pizza right by the water'], ['Due Laghi, Peschiera', 'Easy pizza and pasta'], ['Gem’s Brew Bar, Lazise', 'Outdoor tables, good with kids']],
    days: ['Overnight flight', 'Land, drive to the lake, early night', 'Pool and playground', 'Lazise old town and gelato', 'Gardaland', 'Slow pool day', 'Sirmione castle and boat', 'Lake swim', 'Water park', 'Peschiera by bike', 'Pool day, pizza night', 'Boat to Malcesine', 'Ride up Monte Baldo', 'Last swim, pack', 'Fly home'],
    june: { temp: 30, rain: 4 },
  },
  {
    id: 'slovenia', name: 'Terme Čatež', country: 'Slovenia', style: 'Homes by a giant water park, no beach', art: 'slovenia', town: 'Čatež ob Savi',
    code: 'ZAG', tz: 6, late: 1, when: 'We only checked these dates.',
    best: 'Giant water park every day, plus caves and dragons',
    catch: 'No sea, and expensive flights',
    flights: [
      { id: 'kl-zag', n: 'KLM to Zagreb, 1 stop, then drive', p: 1600, h: 10.9, s: 1 },
    ],
    stays: [
      { id: 'mediteran', q: 'Mediteran Homes with Terme Čatež Tickets', n: 'Mediteran Homes, 2 bedrooms, water park tickets', note: 'Free cancellation until 13 June. Water park tickets are included.', p: 3596, score: 8.5, r: {}, c: { act: [400, 'Cave train, dragon city, castles'] } },
      { id: 'lotty', n: 'Lotty, 2 bedrooms', q: 'Lotty', note: 'Free cancellation until 15 June. You pay for the water park.', p: 1771, score: 9.1, r: { pool: 7 }, why: { pool: 'Giant water park nearby, about 6 paid days' } },
      { id: 'biser', q: 'Počitniška hiša Skriti biser Čatež', n: 'Skriti biser house, 2 bedrooms, bunk beds', note: 'Free cancellation until 13 June. You pay for the water park.', p: 2018, score: 9.8, r: { pool: 7 }, why: { pool: 'Giant water park nearby, about 6 paid days' } },
      { id: 'lotus', air: '674631126070236923', n: 'Spa House Lotus, fenced garden', note: 'Free cancellation until 15 June. You pay for the water park.', p: 1816, score: 4.94, r: { pool: 7 }, why: { pool: 'Giant water park nearby, about 6 paid days' } },
    ],
    cost: { food: [1700, 'Dinners out, breakfast and lunch at home'], act: [1270, 'About 6 water park days, cave, castles'], local: [900, 'Car for 2 weeks, tolls, gas'], extra: [340, 'Bags, insurance, phone data'] },
    rate: { food: 7, kids: 9, weather: 7, visits: 8, security: 9, beach: 0, pool: 10 },
    why: { food: 'Good pizza, grills and big portions', kids: 'Pirate island, wave pool, kids’ slides', weather: '28°C, about 5 rainy days in 15', visits: 'Cave train, dragon city, castles', security: 'Canada: normal precautions', beach: 'No sea', pool: 'Wave pool, lazy river, slides, pirate island' },
    visits: [['Postojna Cave', 'Ride a little train into a giant cave'], ['Ljubljana', 'Find the dragons, then a boat ride'], ['Mokrice Castle', 'Castle and park close by']],
    eat: [['Pizzeria Italia, Brežice', 'Pizza for an easy night'], ['Gostilna Les, Brežice', 'Local dishes, well rated'], ['Gostilna Kocjan, Stara vas', 'Local food with a playground']],
    days: ['Overnight flight', 'Land, drive, early night', 'Water park', 'Mokrice Castle', 'Water park', 'Ljubljana and its dragons', 'Slow day, Brežice', 'Water park', 'Postojna Cave train', 'Water park', 'Zagreb for the day', 'Slow day, bikes', 'Water park', 'Last slides, pack', 'Fly home'],
    june: { temp: 28, rain: 5 },
  },
  {
    id: 'nassau', name: 'Nassau', country: 'Bahamas', style: 'Apartment near the beach', art: 'nassau', town: 'Nassau',
    code: 'NAS', tz: 0, late: 0, when: 'The nonstop is on the 21st.',
    best: 'Under 4 hours, nonstop, no jet lag',
    catch: 'Food and stays cost a lot',
    flights: [
      { id: 'ac-nas', n: 'Air Canada, nonstop', p: 551, h: 3.8, s: 0, d: ['2027-06-21', '2027-07-05'] },
      { id: 'pd-nas', n: 'Porter, 1 stop, leaves early', p: 555, h: 5.9, s: 1, d: ['2027-06-20', '2027-07-04'] },
      { id: 'ac-nas-19', n: 'Air Canada, 1 stop', p: 573, h: 7, s: 1, d: ['2027-06-19', '2027-07-03'] },
    ],
    stays: [
      { id: 'saunders', air: '1618903425618446075', n: 'Saunders Beach flat, 2 bedrooms, no pool', note: 'Free cancellation until 21 May. The beach is a 10-minute walk, the Fish Fry is walkable too.', p: 2677, score: 4.79, r: {} },
      { id: 'shores', air: '39276001', n: 'Comfort Shores, 1 bedroom, near the beach, no pool', note: 'Free cancellation until 19 June. The beach is 3 minutes on foot. The kids share a sofa bed.', p: 2744, score: 4.86, r: { beach: 9 },
        c: { local: [750, 'Airport taxis, buses, more rides'] }, why: { beach: '3 minutes on foot' } },
      { id: 'vincent', air: '53173021', n: 'Seaside flat, 2 bedrooms, beach at the door, no pool', note: 'Free cancellation until 15 June. Quiet area, 20 minutes from town. You need a car.', p: 2833, score: 4.76, r: { beach: 9 }, c: { local: [1350, 'Car for 2 weeks, gas'] }, style: 'Apartment by the sea', why: { beach: 'At the door, quiet' } },
      { id: 'east', air: '2357338', n: 'Nassau East townhouse, 2 bedrooms, private pool', note: 'Free cancellation until 19 June. The beach is a 10 to 15-minute walk. You need a car.', p: 2996, score: 4.77, r: { pool: 9 },
        c: { local: [1350, 'Car for 2 weeks, gas'] }, style: 'Townhouse with private pool', why: { beach: 'A 10 to 15-minute walk', pool: 'Your own private pool' } },
      { id: 'flat', air: '1360974013099339844', n: 'Beach flat, 2 bedrooms, shared pool', note: 'Free cancellation until 15 June. Short walk to the beach and the Fish Fry. Stairs, no elevator.', p: 3796, score: 4.78, r: { beach: 8, pool: 7 },
        c: { local: [550, 'Airport taxis, buses, some rides'] }, style: 'Apartment with pool near the beach', why: { beach: 'Short walk to the beach', pool: 'Shared pool' } },
      { id: 'orange', q: 'Orange Hill Beach Inn', n: 'Orange Hill Beach Inn, 1 room, pool', note: 'Free cancellation until 19 June. The beach is 2 minutes away. No kitchen.', p: 4609, score: 8.3, r: { beach: 9, pool: 7 },
        c: { food: [3500, 'Meals out, no kitchen'], local: [700, 'Taxis, buses'] }, style: 'Small hotel near the beach', why: { beach: 'Across the road', pool: 'Hotel pool' } },
      { id: 'comfort', q: 'Comfort Suites Paradise Island', n: 'Comfort Suites, 1 room, Atlantis water park included', note: 'Free cancellation until 17 June. Breakfast included. Ask the hotel to confirm the park for 2027.', p: 7448, score: 7.6, r: { kids: 10, beach: 9, pool: 10 },
        c: { food: [3000, 'Breakfast is included, no kitchen'], act: [350, 'The water park is included'], local: [450, 'Airport taxis, a few rides'] },
        style: 'Hotel next to Atlantis', why: { kids: 'Slides, lazy river and lagoons every day', beach: 'Atlantis beaches next door', pool: 'All the Atlantis pools' } },
    ],
    cost: { food: [2600, 'Meals at home, some dinners out'], act: [900, 'One water park day, zoo, small outings'], local: [550, 'Airport taxis, buses, some rides'], extra: [480, 'Bags, insurance, phone data'] },
    rate: { food: 6, kids: 8, weather: 7, visits: 7, security: 5, beach: 7, pool: 1 },
    why: { food: 'Fresh fish and conch, but high prices', kids: 'Water parks, flamingos, calm warm sea', weather: '30°C, about 7 rainy days in 15, mostly short', visits: 'Forts, zoo, pirate museum', security: 'Canada: high caution, crime in Nassau', beach: 'A 10-minute walk', pool: 'No pool in this stay' },
    visits: [['Ardastra Gardens', 'Marching flamingos, feed the parrots'], ['Baha Bay', 'Water park by the beach, one big day'], ['Fort Fincastle', 'Ship-shaped fort by the Queen’s Staircase'], ['Pirates of Nassau', 'Small pirate museum, good if it rains']],
    eat: [['Oh Andros, Arawak Cay', 'Big plates of fried fish to share'], ['Pizza Lab, Baha Mar', 'Pizza and kids’ drinks'], ['Anthony’s Grill, Paradise Island', 'Casual, open all day']],
    days: ['Afternoon flight, nonstop', 'Groceries, first beach', 'Beach day', 'Ardastra flamingos and parrots', 'Slow day, ice cream', 'Fort Fincastle and Queen’s Staircase', 'Cable Beach, pizza', 'Baha Bay water park', 'Rest, easy beach afternoon', 'Paradise Island beach', 'Pirate museum, lunch at the Fish Fry', 'Beach day', 'Slow day, dinner by the sea', 'Last beach day, pack', 'Swim, then evening flight home'],
    june: { temp: 30, rain: 7, sea: 30 },
  },
  {
    id: 'hawaii', guide: 'https://keduo.github.io/june-trip/hawaii.html', found: '1 January', name: 'Hawaii', country: 'Oahu', style: 'Apartment near Waikiki Beach, 18 days', art: 'hawaii', town: 'Waikiki',
    code: 'HNL', tz: 6, late: 0, when: 'About 325,000 points, or $3,250, for the four of you.',
    best: 'Calm beaches, sea turtles and a dinosaur valley',
    catch: 'Price leaves out flights, paid with Amex points',
    flights: [
      { id: 'points', n: 'Paid with Amex points, 2 stops out, 1 stop back', p: 0, h: 16.3, s: 2, d: ['2027-06-19', '2027-07-06'] },
      { id: 'cash', n: 'Same flights, paid in cash', p: 813, h: 16.3, s: 2, d: ['2027-06-19', '2027-07-06'] },
    ],
    stays: [
      { id: 'monarch', air: '1697764762053927185', n: 'Pacific Monarch, 1 bedroom, rooftop pool', note: 'Free cancellation before 5 June. Only 6 reviews so far. The kids get the 2 single beds, you get the sofa bed.', p: 4917, score: 4.83, r: {} },
      { id: 'canal', air: '50735175', n: 'Canal view apartment, 1 bedroom, heated rooftop pool', note: 'Free cancellation before 14 June. 2 queen beds and a sofa bed.', p: 4664, score: 4.79, r: { beach: 8 }, why: { beach: '10-minute walk, calm water behind a sea wall', pool: 'Heated rooftop pool' } },
    ],
    cost: { food: [3990, 'Breakfast and lunch at home, casual dinners'], act: [719, 'Dinosaur valley, zoo, snorkelling, museum'], local: [828, 'Taxis, buses and a car for 3 days'], extra: [750, 'Bags, insurance, phone data, beach gear'] },
    rate: { food: 8, kids: 8, weather: 7, visits: 9, security: 9, beach: 9, pool: 7 },
    why: { food: 'Noodles, rice plates and fresh fruit, but pricey', kids: 'Zoo, aquarium and calm water, no kids’ club', weather: '28°C, about 7 days in 15 with rain', visits: 'Reef fish, a volcano hike, dinosaurs', security: 'Canada: normal precautions', beach: '5-minute walk, calm water behind a sea wall', pool: 'Rooftop pool and hot tub' },
    visits: [['Hanauma Bay', 'Fish right by the shore, book 2 days before'], ['Diamond Head', 'Early hike with a big view'], ['Kualoa Ranch', 'Ride through the Jurassic Park valley']],
    eat: [['Marugame Udon, Waikiki', 'Fresh noodles, a Waikiki favourite'], ['Musubi Cafe Iyasume, Waikiki', 'Rice snacks and big plate lunches'], ['Rainbow Drive-In, Honolulu', 'Plate lunches at picnic tables']],
    days: ['Fly, land at 8:50 pm', 'First swim at Kūhiō Beach', 'Beach and pool', 'Honolulu Zoo', 'Diamond Head, early', 'Snorkel at Hanauma Bay', 'Beach, then Friday fireworks', 'Farmers’ market breakfast', 'Nothing planned', 'Waikīkī Aquarium', 'Children’s Discovery Center', 'North Shore, turtles and pineapple train', 'Kualoa dinosaur valley', 'Ko Olina lagoons', 'Hilton lagoon', 'Fourth of July', 'A really good dinner', 'Last swim, fly home at 10:05 pm'],
    june: { temp: 28, rain: 7, sea: 26 },
  },
  {
    id: 'dominicana', name: 'Puerto Plata', country: 'Dominican Republic', style: 'All-inclusive package', art: 'dominicana', town: 'Puerto Plata',
    code: 'POP', tz: 0, late: 0, when: 'Price for the 20th only.',
    best: 'Flight, resort and meals in one low price',
    catch: 'Reviews of the food are mixed',
    flights: [
      { id: 'ts-emo', n: 'Air Transat, nonstop', p: 0, pack: 1, h: 4.5, s: 0, d: ['2027-06-20', '2027-07-04'] },
      { id: 'ts-vh', n: 'Air Transat, nonstop', p: 0, pack: 1, h: 4.5, s: 0, d: ['2027-06-20', '2027-07-03'] },
    ],
    stays: [
      { id: 'emotions', pack: 1, d: ['2027-06-20', '2027-07-04'], n: 'Emotions by Hodelpa, 5 pools, kids’ club', note: 'Flights, meals and airport transfer included. Ask about the refund rules.', p: 8396, score: 4.5, r: {} },
      { id: 'ventana', pack: 1, d: ['2027-06-20', '2027-07-03'], n: 'VH Gran Ventana, 3 pools, kids’ club', note: 'One night less. Flights and meals included. Ask about the refund rules.', p: 7366, score: 4.2, r: { food: 5, pool: 7 }, why: { food: 'Four restaurants, simpler resort', pool: 'Three pools' } },
    ],
    cost: { food: [120, 'Meals are included, airport snacks'], act: [450, 'Monkeyland, boat trip, old town'], local: [120, 'Taxis for outings'], extra: [340, 'Bags, tips, insurance'] },
    rate: { food: 6, kids: 8, weather: 7, visits: 7, security: 6, beach: 8, pool: 9 },
    why: { food: 'Seven restaurants, but mixed reviews', kids: 'Kids’ club from age 4, climbing wall, mini golf', weather: '31°C, about 6 rainy days in 15', visits: 'Old fort, monkeys, glass-bottom boat', security: 'Canada: high caution, but not a zone to avoid', beach: 'Golden sand on site, warm sea', pool: 'Five pools' },
    visits: [['San Felipe fort', 'Cannons and sea views, 15 minutes by taxi'], ['Monkeyland', 'Little monkeys climb on your shoulders'], ['Old town', 'Painted wooden houses and ice cream']],
    days: ['Fly, first swim', 'Beach and kids’ club', 'Pool day', 'Old town and San Felipe fort', 'Beach day', 'Monkeyland', 'Slow pool day', 'Sosúa beach, glass-bottom boat', 'Kids’ club, time for two', 'Mini golf and climbing wall', 'Beach day', 'Old town for ice cream', 'Pool day', 'Last swim, pack', 'Fly home'],
    june: { temp: 31, rain: 6, sea: 28 },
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
const flightsFor = (t, s) => t.flights.filter(f => !f.pack === !s.pack && (!s.d || String(f.d) === String(s.d)));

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
  for (const k of ['food', 'act', 'local', 'extra']) cost[k] = oc[k] ?? (s.c?.[k] || t.cost[k])[0] + (k === 'extra' ? f.bag || 0 : 0);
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

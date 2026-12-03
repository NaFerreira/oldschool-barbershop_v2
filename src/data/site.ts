export const whatsappNumber = '5517981212180';
export const whatsappDisplay = '(17) 98121-2180';
export const whatsappMessage = 'Olá Daniel! Gostaria de agendar um horário.';
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
export const whatsappDrinksUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá Daniel! Queria saber mais sobre os drinks da casa.')}`;
export const whatsappPoolUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá Daniel! Queria saber sobre o bilhar e o fliperama.')}`;
export const whatsappFestivalUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá Daniel! Queria saber mais sobre o Beer Festival.')}`;

export const telephoneUrl = `tel:+${whatsappNumber}`;

export const instagramHandle = '@danielfreitasbarber13';
export const instagramUrl = 'https://www.instagram.com/danielfreitasbarber13/';

export const address = {
  street: 'Av 13, nº 626',
  between: 'Entre as ruas 18 e 16',
  city: 'Barretos — SP',
  zip: '14780-270',
};

export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Av 13, 626, entre ruas 18 e 16, Barretos, SP, 14780-270');

// PLACEHOLDER — substituir pelos valores reais do Daniel antes da entrega.
export const services = [
  { name: 'Corte masculino', price: 'R$ 50' },
  { name: 'Barba', price: 'R$ 40' },
  { name: 'Corte + barba', price: 'R$ 80' },
];

// PLACEHOLDER — confirmar com o Daniel.
export const servicesNote = 'Sobrancelha R$ 15 · pigmentação R$ 30.';

// PLACEHOLDER — substituir pelo horário real do Daniel.
export const hours = [
  { days: 'Terça a sexta', time: '09:00–20:00' },
  { days: 'Sábado', time: '08:00–18:00' },
  { days: 'Dom e seg', time: 'Fechado' },
];

export const drinks = [
  {
    name: 'Black Cherry Coffee',
    tagline: 'Cereja, café e whisky. Uma combinação que marca.',
    ingredients: [
      'Whisky Jim Beam Black Cherry',
      'Café espresso',
      'Xarope de baunilha',
      'Gelo',
      'Cereja',
    ],
    price: 'R$ 35',
  },
  {
    name: 'Old School Café',
    tagline: 'Sabor forte, como um bom corte.',
    ingredients: [
      'Rum envelhecido',
      'Licor de doce de leite',
      'Café espresso',
      'Especiarias',
      'Gelo',
    ],
    price: 'R$ 32',
  },
  {
    name: 'Jim Beam Black Cherry',
    tagline: 'Simples, autêntico, inconfundível.',
    ingredients: ['Jim Beam Black Cherry', 'Gelo grande', 'Cereja'],
    price: 'R$ 25',
  },
];

export const drinksNote = 'Cereja, café e whisky · Rum, doce de leite e café · Jim Beam com cereja.';

export const beers = [
  { name: 'Heineken', price: 'R$ 10' },
  { name: 'Sol', price: 'R$ 10' },
  { name: 'Budweiser', price: 'R$ 8' },
  { name: 'Spaten', price: 'R$ 10' },
  { name: 'Stella Artois', price: 'R$ 12' },
];

export const beerNote = 'Artesanais R$ 12 — outras marcas na geladeira.';

// Mantido para os componentes antigos, que saem do fluxo nesta reformulação.
export const beerGroups = [
  {
    name: 'Lager',
    items: [
      { name: 'Heineken', price: 'R$ 10' },
      { name: 'Sol', price: 'R$ 10' },
      { name: 'Budweiser', price: 'R$ 8' },
      { name: 'Spaten', price: 'R$ 10' },
    ],
  },
  {
    name: 'Long neck',
    items: [{ name: 'Stella Artois', price: 'R$ 12' }],
  },
];

export const houseBeer = {
  name: 'Artesanais selecionadas',
  price: 'R$ 12',
  note: 'Consultar opções disponíveis na geladeira',
};

export const houseStory =
  'Daniel Freitas, 48 anos, é o barbeiro da casa. Rock, carros antigos e Star Wars dividem espaço com a navalha e a cervejeira. No segundo ambiente, a mesa de bilhar e o fliperama Arcade. Na varanda, o charuto e a conversa que não tem hora.';

export const beerFestivalStory =
  'O Beer Festival nasceu há cinco anos, de um encontro de amigos que virou tradição. Um dia inteiro de cerveja boa, comida e conversa longa — do primeiro brinde ao último jogo de bilhar.';

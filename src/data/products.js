const BASE_URL = import.meta.env.BASE_URL;

const products = [
  {
    id: 1,
    name: "Master Sword",
    category: "Arma Legendaria",
    price: 1200,
    image: `${BASE_URL}images/products/master-sword.png`,
  },

  {
    id: 2,
    name: "Dragon Balls",
    category: "Artefacto Mítico",
    price: 3500,
    image: `${BASE_URL}images/products/dragon-balls.jpg`,
  },

  {
    id: 3,
    name: "Pokédex",
    category: "Tecnología",
    price: 900,
    image: `${BASE_URL}images/products/pokedex.webp`,
  },

  {
    id: 4,
    name: "Death Note",
    category: "Objeto Prohibido",
    price: 1800,
    image: `${BASE_URL}images/products/death-note.jpg`,
  },

  {
    id: 5,
    name: "Portal Gun",
    category: "Tecnología Interdimensional",
    price: 4200,
    image: `${BASE_URL}images/products/portal-gun.jpg`,
  },

  {
    id: 6,
    name: "Omnitrix",
    category: "Tecnología Alienígena",
    price: 2900,
    image: `${BASE_URL}images/products/omnitrix.jpg`,
  },
];

export default products;
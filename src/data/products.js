const BASE_URL = import.meta.env.BASE_URL;

const products = [
  {
    id: 1,
    name: "Master Sword",
    price: 1200,
    image: `${BASE_URL}images/products/master-sword.png`,
    category: "videojuegos"
  },

  {
    id: 2,
    name: "Dragon Balls",
    price: 3500,
    image: `${BASE_URL}images/products/dragon-balls.jpg`,
    category: "anime"

  },

  {
    id: 3,
    name: "Pokédex",
    price: 900,
    image: `${BASE_URL}images/products/pokedex.webp`,
    category: "anime"
  },

  {
    id: 4,
    name: "Death Note",
    price: 1800,
    image: `${BASE_URL}images/products/death-note.jpg`,
    category: "anime"
  },

  {
    id: 5,
    name: "Portal Gun",
    price: 4200,
    image: `${BASE_URL}images/products/portal-gun.jpg`,
    category: "videojuegos"
  },

  {
    id: 6,
    name: "Omnitrix",
    price: 2900,
    image: `${BASE_URL}images/products/omnitrix.jpg`,
    category: "modelkits"
  },
];

export default products;
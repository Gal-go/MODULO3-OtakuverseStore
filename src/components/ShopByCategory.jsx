const BASE_URL = import.meta.env.BASE_URL;

function ShopByCategory() {
  const categories = [
    {
      name: "FIGURAS",
      image: `${BASE_URL}images/categories/figuras.webp`,
    },
    {
      name: "PELUCHES",
      image: `${BASE_URL}images/categories/peluches.jpg`,
    },
    {
      name: "OFERTAS",
      image: `${BASE_URL}images/categories/ofertas.webp`,
    },
  ];

  return (
    <section className="categories">
      <h2>NUESTRAS CATEGORIAS</h2>

      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category.name}
            className="category-card"
          >
            <img src={category.image} alt={category.name} />
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShopByCategory;
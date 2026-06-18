function ShopByCategory() {
  const categories = [
    {
      name: "FIGURAS",
      image: "src/public/images/categories/figuras.webp",
    },
    {
      name: "PELUCHES",
      image: "src/public/images/categories/peluches.jpg",
    },
    {
      name: "OFERTAS",
      image: "src/public/images/categories/ofertas.webp",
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
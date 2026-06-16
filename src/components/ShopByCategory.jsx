function ShopByCategory() {
const categories = [
  "FIGURAS",
  "MODEL KITS",
  "PELUCHES",
  "NOVEDADES",
  "OFERTAS",
];

  return (
    <section className="categories">
              <h2>NUESTRAS CATEGORIAS</h2>

      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category}
            className="category-card"
          >
            {category}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShopByCategory;
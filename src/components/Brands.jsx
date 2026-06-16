function Brands() {
  const brands = [
    "BANDAI",
    "BANPRESTO",
    "GOOD SMILE",
    "FUNKO",
    "KOTOBUKIYA",
  ];

  return (
    <section className="brands">
      <h2>MARCAS</h2>

      <div className="brands-grid">
        {brands.map((brand) => (
          <div
            key={brand}
            className="brand-card"
          >
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Brands;
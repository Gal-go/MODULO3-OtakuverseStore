function Brands() {
  const brands = [
    {
      name: "Banpresto",
      image: "src/public/images/brands/banpresto.webp",
    },
    {
      name: "Funko",
      image: "src/public/images/brands/funko.webp",
    },
    {
      name: "Nintendo",
      image: "src/public/images/brands/Nintendo.png",
    },
  ];

  return (
    <section className="brands">
      <h2>MARCAS</h2>

      <div className="brands-grid">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="brand-card"
          >
            <img src={brand.image} alt={brand.name} />
            <h3>{brand.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Brands;
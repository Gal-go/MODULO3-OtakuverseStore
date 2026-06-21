const BASE_URL = import.meta.env.BASE_URL;

function Brands() {
  const brands = [
    {
      name: "Banpresto",
      image: `${BASE_URL}images/brands/banpresto.webp`,
    },
    {
      name: "Funko",
      image: `${BASE_URL}images/brands/funko.webp`,
    },
    {
      name: "Nintendo",
      image: `${BASE_URL}images/brands/Nintendo.png`,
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
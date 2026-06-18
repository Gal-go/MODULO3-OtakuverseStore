function Franchises() {
  const franchises = [
    {
      name: "Dragon Ball",
      image: "src/public/images/franchises/dragon-ball.webp",
    },
    {
      name: "Naruto",
      image: "src/public/images/franchises/naruto.jpg",
    },
    {
      name: "Pokemon",
      image: "src/public/images/franchises/pokemon.jpg",
    },
  ];

  return (
    <section className="franchises">
      <h2>FRANQUICIAS POPULARES</h2>

      <div className="franchises-grid">

        {franchises.map((franchise) => (

          <div
            key={franchise.name}
            className="franchise-card"
          >

            <img
              src={franchise.image}
              alt={franchise.name}
            />

            <h3>
              {franchise.name}
            </h3>

          </div>

        ))}

      </div>
    </section>
  );
}

export default Franchises;
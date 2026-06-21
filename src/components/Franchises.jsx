const BASE_URL = import.meta.env.BASE_URL;

function Franchises() {
  const franchises = [
    {
      name: "Dragon Ball",
      image: `${BASE_URL}images/franchises/dragon-ball.webp`,
    },
    {
      name: "Naruto",
      image: `${BASE_URL}images/franchises/naruto.jpg`,
    },
    {
      name: "Pokemon",
      image: `${BASE_URL}images/franchises/pokemon.jpg`,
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
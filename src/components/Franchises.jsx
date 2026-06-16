function Franchises() {
  const franchises = [
    "NARUTO",
    "DRAGON BALL",
    "ONE PIECE",
    "POKÉMON",
    "BLEACH",
    "ATTACK ON TITAN",
  ];

  return (
    <section className="franchises">
      <h2>FRANQUICIAS</h2>

      <div className="franchises-grid">
        {franchises.map((franchise) => (
          <div
            key={franchise}
            className="franchise-card"
          >
            {franchise}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Franchises;
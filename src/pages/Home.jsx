import { useEffect, useState } from "react";
import Welcome from "../components/Welcome";
import ShopByCategory from "../components/ShopByCategory";
import Brands from "../components/Brands";
import Franchises from "../components/Franchises";
import About from "../components/About";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import { getTopAnime } from "../services/animeService";

function Home() {
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadAnime() {
      try {
        const result = await getTopAnime();
        setAnime(result);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadAnime();
  }, []);

  if (loading) return <h2>Cargando...</h2>;
  if (error) return <h2>Error al cargar la página.</h2>;

  return (
    <>
      <Welcome />

      <section className="featured-anime">
        <h2>Anime destacado</h2>
        {anime ? (
          <article className="anime-card">
            <img
              src={anime.images?.jpg?.image_url}
              alt={anime.title}
            />
            <div>
              <h3>{anime.title}</h3>
              <p>Rank: {anime.rank}</p>
            </div>
          </article>
        ) : (
          <p>No se pudo cargar el anime destacado.</p>
        )}
      </section>

      <ShopByCategory />

      <Brands />

      <Franchises />

      <section className="featured-products">
        <h2>PRODUCTOS DESTACADOS</h2>

        <div className="catalog">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <About />
    </>
  );
}

export default Home;
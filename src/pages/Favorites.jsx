import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";

function Favorites() {
  const {
    favorites,
    removeFavorite,
  } = useContext(FavoritesContext);

  return (
    <div className="favorites-page">

      <h1>Mis Favoritos</h1>

      <div className="catalog">

        {favorites.map((product) => (

          <article
            key={product.id}
            className="card"
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="card-content">

              <h3>{product.name}</h3>

              <p>{product.category}</p>

              <Link
                to={`/product/${product.id}`}
              >
                <button>
                  Ver Detalle
                </button>
              </Link>

              <button
                onClick={() =>
                  removeFavorite(product.id)
                }
              >
                Quitar
              </button>

            </div>

          </article>

        ))}

      </div>

    </div>
  );
}

export default Favorites;
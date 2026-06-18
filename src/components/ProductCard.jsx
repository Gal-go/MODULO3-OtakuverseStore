import { Link } from "react-router-dom";
import { useContext, } from "react";
import { FavoritesContext, } from "../context/FavoritesContext";

function ProductCard({ product }) {
  const { addFavorite, favorites } = useContext(FavoritesContext);

  const isFavorite =
    favorites.some(
      fav => fav.id === product.id
    );

  return (
    <article className="card">
      <img
        src={product.image}
        alt={product.name}
      />

      <div className="card-content">
        <span className="rarity">
          ⭐ LEGENDARIO
        </span>

        <h3>{product.name}</h3>

        <p>{product.category}</p>

        <p className="price">
          ${product.price}
        </p>

        <Link to={`/product/${product.id}`}>
          <button>Ver Detalle</button>
        </Link>

        <button
          disabled={isFavorite}
          onClick={() =>
            addFavorite(product)
          }
        >
          {isFavorite
            ? "❤️ En Favoritos"
            : "🤍 Favorito"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
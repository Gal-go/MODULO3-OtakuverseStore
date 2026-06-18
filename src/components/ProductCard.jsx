import { Link } from "react-router-dom";

function ProductCard({ product }) {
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
      </div>
    </article>
  );
}

export default ProductCard;
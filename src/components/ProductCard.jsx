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

        <button>
          Ver Detalle
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
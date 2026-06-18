import { useParams } from "react-router-dom";
import products from "../data/products";

function Product() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Producto no encontrado</h2>;
  }

  return (
    <div className="product-detail">

      <img
        src={product.image}
        alt={product.name}
      />

      <div>
        <h1>{product.name}</h1>

        <h3>{product.category}</h3>

        <p>
          Este artefacto pertenece a una de las
          colecciones más buscadas de OtakuVerse.
        </p>

        <h2>${product.price}</h2>
      </div>

    </div>
  );
}

export default Product;
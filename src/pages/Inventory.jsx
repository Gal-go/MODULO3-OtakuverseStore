import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Inventory() {
  return (
    <section className="catalog">
      <h1>Inventario</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </section>
  );
}

export default Inventory;
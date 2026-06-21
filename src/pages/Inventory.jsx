import { useMemo } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import useSearch from "../hooks/useSearch";

function Inventory() {
  const { search, setSearch } = useSearch();
  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <section className="inventory-page">
      <h1>Inventario</h1>

      <div className="search-box">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          type="text"
          placeholder="Buscar producto..."
        />
      </div>

      {filteredProducts.length === 0 ? (
        <p>No se encontraron productos.</p>
      ) : (
        <div className="catalog">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Inventory;
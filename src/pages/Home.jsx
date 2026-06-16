import Welcome from "../components/Welcome";
import ShopByCategory from "../components/ShopByCategory";
import Brands from "../components/Brands";
import Franchises from "../components/Franchises";
import About from "../components/About";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  return (
    <>
      <Welcome />
      
      <ShopByCategory />

      <Brands />

      <Franchises />

      <section className="catalog">
        <h2>
          Featured Products
        </h2>

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </section>

      <About />
    </>
  );
}

export default Home;
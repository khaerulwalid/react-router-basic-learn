import { Link } from "react-router";

const products = [
  { id: 1, name: "Laptop", price: 15000000 },
  { id: 2, name: "Keyboard", price: 500000 },
  { id: 3, name: "Mouse", price: 250000 },
];

function ProductsPage() {
  return (
    <section>
      <h1>Products Page</h1>
      <p>Daftar produk:</p>

      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>Rp{product.price.toLocaleString("id-ID")}</p>

            <Link to={`/products/${product.id}`}>Lihat Detail</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductsPage;
import { Link, useNavigate, useParams } from "react-router";

const products = [
  { id: 1, name: "Laptop", price: 15000000, stock: 10 },
  { id: 2, name: "Keyboard", price: 500000, stock: 25 },
  { id: 3, name: "Mouse", price: 250000, stock: 50 },
];

function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <section>
        <h1>Produk tidak ditemukan</h1>
        <p>Produk dengan ID {productId} tidak tersedia.</p>
        <Link to="/products">Kembali ke Products</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Product Detail</h1>

      <div className="product-card">
        <p>ID: {product.id}</p>
        <p>Nama: {product.name}</p>
        <p>Harga: Rp{product.price.toLocaleString("id-ID")}</p>
        <p>Stok: {product.stock}</p>
      </div>

      <button onClick={() => navigate("/products")}>
        Kembali ke Products
      </button>
    </section>
  );
}

export default ProductDetailPage;
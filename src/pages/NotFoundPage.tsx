import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section>
      <h1>404 - Halaman tidak ditemukan</h1>
      <p>URL yang Anda buka tidak tersedia.</p>
      <Link to="/">Kembali ke Home</Link>
    </section>
  );
}

export default NotFoundPage;
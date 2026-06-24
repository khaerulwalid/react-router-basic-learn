import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <div>
      <Navbar />

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 Belajar React Router Bersama Hadisun</p>
      </footer>
    </div>
  );
}

export default MainLayout;
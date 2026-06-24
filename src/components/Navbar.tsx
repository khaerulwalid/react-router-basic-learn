import { NavLink } from "react-router";

function Navbar() {
  const getNavClass = ({ isActive }: { isActive: boolean }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <header className="header">
      <div className="brand">React Router App</div>

      <nav className="navbar">
        <NavLink to="/" className={getNavClass}>
          Home
        </NavLink>

        <NavLink to="/about" className={getNavClass}>
          About
        </NavLink>

        <NavLink to="/products" className={getNavClass}>
          Products
        </NavLink>

        <NavLink to="/login" className={getNavClass}>
          Login
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{
      width: "100%",
      height: "70px",
      backgroundColor: "#ffcc66",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 40px",
      boxSizing: "border-box",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    }}>
      <h1 style={{ margin: 0 }}>My Recipe App</h1>
      <nav>
        <Link to="/" style={{ marginRight: "15px", textDecoration: "none", color: "black" }}>
          Home
        </Link>
      </nav>
    </header>
  );
}

export default Header;

import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{ padding: "10px", background: "#ffcc66" }}>
      <h1>My Recipe App</h1>
      <nav>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
      </nav>
    </header>
  );
}

export default Header;

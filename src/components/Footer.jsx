function Footer() {
  return (
    <footer style={{
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "30px 20px",
      marginTop: "40px",
      textAlign: "center"
    }}>
      <h2 style={{ marginBottom: "10px", color: "#f39c12" }}>🍴 My Recipe App</h2>
      <p style={{ marginBottom: "15px" }}>
        Discover delicious recipes and share the joy of cooking!
      </p>
      <div style={{ marginBottom: "15px" }}>
        <a href="https://facebook.com" target="_blank" rel="noreferrer"
           style={{ color: "white", margin: "0 10px", fontSize: "18px" }}>Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer"
           style={{ color: "white", margin: "0 10px", fontSize: "18px" }}>Instagram</a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer"
           style={{ color: "white", margin: "0 10px", fontSize: "18px" }}>Twitter</a>
      </div>
      <p style={{ fontSize: "14px", color: "#bdc3c7" }}>
        © {new Date().getFullYear()} My Recipe App | Designed with ❤️
      </p>
    </footer>
  );
}

export default Footer;

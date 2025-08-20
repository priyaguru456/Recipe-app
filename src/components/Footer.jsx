// function Footer() {
//   return (
//     <footer style={{
//       backgroundColor: "#2c3e50",
//       color: "white",
//       padding: "30px 20px",
//       marginTop: "40px",
//       textAlign: "center"
//     }}>
//       <h2 style={{ marginBottom: "10px", color: "#f39c12" }}>🍴 My Recipe App</h2>
//       <p style={{ marginBottom: "15px" }}>
//         Discover delicious recipes and share the joy of cooking!
//       </p>
//       <div style={{ marginBottom: "15px" }}>
//         <a href="https://facebook.com" target="_blank" rel="noreferrer"
//            style={{ color: "white", margin: "0 10px", fontSize: "18px" }}>Facebook</a>
//         <a href="https://instagram.com" target="_blank" rel="noreferrer"
//            style={{ color: "white", margin: "0 10px", fontSize: "18px" }}>Instagram</a>
//         <a href="https://twitter.com" target="_blank" rel="noreferrer"
//            style={{ color: "white", margin: "0 10px", fontSize: "18px" }}>Twitter</a>
//       </div>
//       <p style={{ fontSize: "14px", color: "#bdc3c7" }}>
//         © {new Date().getFullYear()} My Recipe App | Designed with ❤️
//       </p>
//     </footer>
//   );
// }

// export default Footer;



// function Footer() {
//   return (
//     <footer style={{
//       width: "100%",
//       height: "60px",
//       backgroundColor: "#ffcc66",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       boxSizing: "border-box",
//       boxShadow: "0 -2px 5px rgba(0,0,0,0.1)",
//       marginTop: "20px"
//     }}>
//       <p style={{ margin: 0 }}>© {new Date().getFullYear()} My Recipe App</p>
//     </footer>
//   );
// }

// export default Footer;


function Footer() {
  return (
    <footer style={{
      width: "100%",
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "40px 20px",
      marginTop: "40px",
      boxSizing: "border-box"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }}>
        
        {/* Brand Section */}
        <div style={{ flex: "1 1 250px", marginBottom: "20px" }}>
          <h2 style={{ color: "#f39c12", marginBottom: "10px" }}>🍴 My Recipe App</h2>
          <p style={{ lineHeight: "1.6", fontSize: "14px" }}>
            Discover delicious recipes, explore cuisines, and share the joy of cooking with friends & family.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: "1 1 200px", marginBottom: "20px" }}>
          <h3 style={{ marginBottom: "10px", color: "#f39c12" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
            <li><a href="/" style={{ color: "white", textDecoration: "none" }}>🏠 Home</a></li>
            <li><a href="/" style={{ color: "white", textDecoration: "none" }}>📖 Recipes</a></li>
            <li><a href="/" style={{ color: "white", textDecoration: "none" }}>✨ Popular</a></li>
            <li><a href="/" style={{ color: "white", textDecoration: "none" }}>📩 Contact</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div style={{ flex: "1 1 250px", marginBottom: "20px" }}>
          <h3 style={{ marginBottom: "10px", color: "#f39c12" }}>Contact</h3>
          <p>📧 priyaguru389@gmail.com</p>
          <p>📞 +91 9692343743</p>
          <p>📍 Bhubaneswar, India</p>
        </div>

        {/* Social Media */}
        <div style={{ flex: "1 1 200px", marginBottom: "20px" }}>
          <h3 style={{ marginBottom: "10px", color: "#f39c12" }}>Follow Us</h3>
          <div>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
              style={{ marginRight: "15px", color: "#3b5998", fontSize: "20px" }}>🌐 Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              style={{ marginRight: "15px", color: "#e1306c", fontSize: "20px" }}>📸 Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"
              style={{ marginRight: "15px", color: "#1da1f2", fontSize: "20px" }}>🐦 Twitter</a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div style={{ textAlign: "center", marginTop: "30px", fontSize: "14px", color: "#bdc3c7" }}>
        © {new Date().getFullYear()} My Recipe App | Made with ❤️ in India
      </div>
    </footer>
  );
}

export default Footer;

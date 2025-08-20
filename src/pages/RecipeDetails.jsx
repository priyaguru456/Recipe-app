import { useParams, Link } from "react-router-dom";
import recipes from "../data/recipes";

function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === parseInt(id));

  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div style={{ padding: "30px", display: "flex", gap: "30px", alignItems: "flex-start" }}>
      {/* Left: Recipe Image */}
      <div style={{ flex: 1 }}>
        <img 
          src={recipe.image} 
          alt={recipe.name} 
          style={{ width: "100%", height: "400px", borderRadius: "12px", objectFit: "cover" }} 
        />
      </div>

      {/* Right: Recipe Info */}
      <div style={{ flex: 2 }}>
        <h2 style={{ color: "#e67e22", marginBottom: "10px" }}>{recipe.name}</h2>
        <p><strong>⏱ Cooking Time:</strong> {recipe.time || "30 minutes"}</p>
        <p><strong>⭐ Rating:</strong> {recipe.rating || "4.5"} / 5</p>
        <p><strong>🍽 Cuisine:</strong> {recipe.cuisine || "International"}</p>

        <h3 style={{ marginTop: "20px" }}>🛒 Ingredients:</h3>
        <ul>
          {recipe.ingredients.map((ing, index) => <li key={index}>{ing}</li>)}
        </ul>

        <h3 style={{ marginTop: "20px" }}>👩‍🍳 Steps:</h3>
        <ol>
          {recipe.steps.map((step, index) => <li key={index}>{step}</li>)}
        </ol>

        <div style={{ marginTop: "20px" }}>
          <Link 
            to="/" 
            style={{
              display: "inline-block",
              backgroundColor: "#27ae60",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              marginRight: "10px"
            }}
          >
            ⬅ Back to Home
          </Link>
          <button 
            style={{
              backgroundColor: "#e74c3c",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
            onClick={() => alert("Recipe saved!")}
          >
            💾 Save Recipe
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;

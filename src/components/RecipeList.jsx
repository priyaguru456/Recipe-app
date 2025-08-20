import { Link } from "react-router-dom";

function RecipeList({ recipes }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {recipes.map(recipe => (
        <div key={recipe.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
          <img src={recipe.image} alt={recipe.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
          <h3>{recipe.name}</h3>
          <Link to={`/recipe/${recipe.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default RecipeList;

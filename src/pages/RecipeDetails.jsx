import { useParams, Link } from "react-router-dom";
import recipes from "../data/recipes";

function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === parseInt(id));

  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{recipe.name}</h2>
      <img src={recipe.image} alt={recipe.name} style={{ width: "400px", height: "300px", objectFit: "cover" }} />
      <h3>Ingredients:</h3>
      <ul>
        {recipe.ingredients.map((ing, index) => <li key={index}>{ing}</li>)}
      </ul>
      <h3>Steps:</h3>
      <ol>
        {recipe.steps.map((step, index) => <li key={index}>{step}</li>)}
      </ol>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default RecipeDetails;

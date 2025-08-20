import { useState } from "react";
import recipesData from "../data/recipes";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recipesData.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <RecipeList recipes={filteredRecipes} />
    </div>
  );
}

export default Home;

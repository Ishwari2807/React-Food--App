import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import useOnline from "../utils/useOnline";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async () => {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    const json = await res.json();
    setMeals(json.meals || []);
    setFilteredMeals(json.meals || []);
  };

  const handleSearch = () => {
    const filtered = meals.filter((meal) =>
      meal.strMeal.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredMeals(filtered);
  };

  const isOnline = useOnline();
  if (!isOnline) {
    return <h1 className="text-center text-xl">Offline, check your internet!</h1>;
  }

  if (meals.length === 0) return <Shimmer />;

  return (
    <div className="body">
      <div className="search flex items-center">
        <input
          type="text"
          placeholder="Search meals..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border p-2 m-2 rounded"
        />
        <button
          className="p-2 m-2 bg-orange-500 text-white rounded hover:opacity-70"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      <div className="res-container flex flex-wrap gap-4 p-4">
        {filteredMeals.length === 0 ? (
          <h2>No data found</h2>
        ) : (
          filteredMeals.map((meal) => (
            <RestaurantCard
              key={meal.idMeal}
              name={meal.strMeal}
              cuisines={[meal.strCategory]}
              cloudinaryImageId={meal.strMealThumb}
              avgRating="4.5"
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Body;

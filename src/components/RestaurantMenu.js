import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import useRestaurant from "../utils/useRestaurant";



const RestaurantMenu = () => {
  const { resId } = useParams(); 
  const restaurant=useRestaurant(resId);
 
  


  if (!restaurant) return <Shimmer />;



  return (
    <div className="restaurant-menu">
      <h1>{restaurant.strMeal}</h1>

      <img
        src={restaurant.strMealThumb}
        alt={restaurant.strMeal}
        width="300"
      />
      
      <h3>Category: {restaurant.strCategory}</h3>
      <h3>Area: {restaurant.strArea}</h3>

      <h2>Menu</h2>
      <p>{restaurant.strInstructions}</p>
    </div>
  );
};

export default RestaurantMenu;

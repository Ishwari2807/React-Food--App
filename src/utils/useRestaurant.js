import {useState,useEffect} from "react";
import {FETCH_MENU_URL} from "../constants";

const useRestaurant=(resId)=>{
    const [restaurant,setRestaurant]=useState(null);

    useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    
    const res = await fetch(
    FETCH_MENU_URL   + resId
    );
    const json = await res.json();
    setRestaurant(json.meals[0]);
  };
  return restaurant;
};
export default useRestaurant;
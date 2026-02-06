import { useDispatch } from "react-redux";
import { addItem } from "./cartSlice";

const RestaurantCard = ({ name, cuisines, cloudinaryImageId, avgRating }) => {
  const dispatch = useDispatch();

  const handleAddItem = () => {
    const item = {
      id: name,
      name,
      cuisines,
      image: cloudinaryImageId,
      rating: avgRating,
    };

    dispatch(addItem(item));
  };

  return (
    <div className="border-2 border-red-500 p-3 flex flex-col">
      <img
        className="w-full h-40 object-cover"
        src={cloudinaryImageId}
        alt={name}
      />

      <h2 className="font-bold mt-2">{name}</h2>
      <h3 className="text-sm text-gray-600">{cuisines.join(", ")}</h3>
      <h4 className="text-sm">{avgRating} ⭐</h4>

      <button
        className="mt-3 bg-green-500 text-white py-1 rounded"
        onClick={handleAddItem}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default RestaurantCard;

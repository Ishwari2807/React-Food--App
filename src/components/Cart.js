import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "./cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const handleClearCart = () => {
    
    dispatch(clearCart());
  };

  return (
    <div className="p-4">
      <h1 className="font-bold text-3xl mb-4">Cart Contents</h1>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      <button
        className="bg-green-100 p-2 m-5"
        onClick={handleClearCart}
      >
        Clear Cart
      </button>

      {cartItems.map((item, index) => (
        <div key={index} className="border p-2 mb-2">
          <h2>{item.name}</h2>
          <p>{item.rating} ⭐</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;

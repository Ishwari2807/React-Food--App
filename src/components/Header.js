import { useState,useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Title = () => (
  <Link to="/">
    <img
      className="h-24"
      alt="logo"
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPJ5GgWf5nAjEGMxfvBPmNCiOm17VLyCJhng&s"
    />
  </Link>
);

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const {user}=useContext(UserContext);
  const cartItems=useSelector(store=>store.cart.items);
  console.log(cartItems);

  return (
    <div className="flex items-center justify-between px-6 py-4 shadow-md bg-orange-200">
      <Title />

      <div className="flex items-center gap-6">
        <ul className="flex gap-6 font-medium list-none">
          <li>
            <Link className="no-underline text-black hover:text-orange-600" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="no-underline text-black hover:text-orange-600" to="/about">
              About
            </Link>
          </li>
          <li>
            <Link className="no-underline text-black hover:text-orange-600" to="/contact">
              Contact Us
            </Link>
          </li>
          <li>
            <Link className="no-underline text-black hover:text-orange-600" to="/instamart">
              Instamart
            </Link>
          </li>
          <Link className="no-underline text-black hover:text-orange-600" to="/cart">
          <li className="cursor-pointer">Cart- {cartItems.length} items</li></Link>
        </ul>

        <button
          className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          {isLoggedIn ? "Log Out" : "Log In"}
          
        </button>
        <div className="flex flex-col items-start">
  <h1 className="font-bold text-amber-950 leading-tight">
    {user.name}
  </h1>
  <span className="text-sm text-amber-900">
    {user.email}
  </span>
</div>

      </div>
    </div>
  );
};

export default Header;

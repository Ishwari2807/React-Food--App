import ProfileClass from "./ProfileClass"
import { useContext } from "react";
import UserContext from "../utils/UserContext";


const About = () => {
  const {user}=useContext(UserContext);
  return (
    <div>
      <h1>About Us</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis sunt vero voluptatum odio tenetur. Dolore, excepturi. Voluptate atque eveniet harum temporibus eius? Error tempora voluptatibus commodi dolorem eveniet aliquid vero?</p>
      <ProfileClass/>
      
    </div>
  )
}

export default About

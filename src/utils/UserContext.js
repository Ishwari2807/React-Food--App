import { createContext } from "react";

const UserContext=createContext({
    user:{
        name:"Ishwari Kulkarni",
        email:"ishwari@gmail.com",
    },
});

export default UserContext;
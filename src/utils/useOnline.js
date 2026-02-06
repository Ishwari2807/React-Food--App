import {useState,useEffect} from "react";
const useOnline = () =>{
    const[isOnline,setIsONline]=useState(true);

    useEffect(() => {
        window.addEventListener("online",()=>{
            setIsONline(true);
        });
        window.addEventListener("offline",()=>{
            setIsONline(false);
        });
    },[]);
    return isOnline;
};
export default useOnline;
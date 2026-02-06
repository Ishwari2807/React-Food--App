import { useState } from "react";

const Section = ({ title, description, isVisible,onShow,onHide }) => {
   
  return (
    <div className="border border-black p-4 m-4 rounded">
      <h1 className="font-bold text-xl mb-2">{title}</h1>
      {
  isVisible ? (
    <button className="underline" onClick={onHide}>Hide</button>
  ) : (
    <button className="underline" onClick={onShow}>Show</button>
  )
}

      
       {isVisible && <h2 className="text-gray-700">{description}</h2>}
      
    </div>
  );
};

const Instamart = () => {
    
    const[visibleSection,setVisibleSection]=useState("")
  return(
    <div>
      <Section
        title="About Instamart"
        description="Why scrambled text? That's exactly the point. By using text that's unreadable but maintains the general pattern of regular writing — including normal word length, spacing, and punctuation — designers can focus on the visual elements of a layout without the actual content getting in the way."
        isVisible={visibleSection==="about"}
        onShow={()=>setVisibleSection("about")}
         onHide={() => setVisibleSection("")}
      
      />

      <Section
        title="Team Instamart"
        description="Why scrambled text? That's exactly the point. By using text that's unreadable but maintains the general pattern of regular writing — including normal word length, spacing, and punctuation — designers can focus on the visual elements of a layout without the actual content getting in the way."
      isVisible={visibleSection==="team"}
        onShow={()=>setVisibleSection("team")}
         onHide={() => setVisibleSection("")}
      />
      <Section
        title="Products"
        description="Why scrambled text? That's exactly the point. By using text that's unreadable but maintains the general pattern of regular writing — including normal word length, spacing, and punctuation — designers can focus on the visual elements of a layout without the actual content getting in the way."
      isVisible={visibleSection==="products"}
        onShow={()=>setVisibleSection("products")}
         onHide={() => setVisibleSection("")}
      />
    </div>
  );
};

export default Instamart;

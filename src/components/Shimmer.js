const Shimmer = () => {
  return (
    <div className="res-container">
      {Array(25).fill("").map((_, index) => (
        <div className="shimmer-card" key={index}></div>
      ))}
    </div>
  );
};

export default Shimmer;

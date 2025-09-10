import { useState } from "react";

export default function LikeButton() {
  // Track whether it's liked or not
  const [liked, setLiked] = useState(false);

  // Toggle on click
  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <div style={{ fontSize: "2rem", cursor: "pointer" }} onClick={toggleLike}>
      
      {liked ? (
        <i className="fa-solid fa-heart" style={{ color: "red" }}></i>
      ) : (
        <i className="fa-regular fa-heart"></i>
      )}
    </div>
  );
}

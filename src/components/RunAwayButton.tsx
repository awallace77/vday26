import { useState } from "react";

const RunawayButton = ({ text }: { text: string }) => {
  // State to store the button's position (top and left percentage values)
  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    relative: true,
  });

  const moveButton = () => {
    // Calculate new random top and left percentages
    // Subtracting a value (e.g., 10) to ensure the button stays within the viewable area
    const newTop = Math.random() * 90;
    const newLeft = Math.random() * 90;

    console.log("New Pos: " + newTop + ", " + newLeft);

    setPosition({ top: newTop, left: newLeft, relative: false });
  };

  const handleClick = () => {
    moveButton();
  };

  return (
    // <div className="relative h-full">
    <button
      className="rounded-2xl bg-gray-300 text-(--coolor-white) font-helvetica-now-display cursor-pointer px-12 py-5 text-xl"
      style={{
        position: `${position.relative ? "relative" : "absolute"}`,
        top: `${position.relative ? "0" : position.top}%`,
        left: `${position.relative ? "0" : position.left}%`,
        transition: "all 0.1s ease-out", // Smooth transition for movement
        cursor: "pointer",
      }}
      onMouseEnter={moveButton}
      onClick={handleClick}
    >
      {text}
    </button>
    // </div>
  );
};

export default RunawayButton;

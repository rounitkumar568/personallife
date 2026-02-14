import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Question() {
  const navigate = useNavigate();

  const noTexts = [
    "NO 😳",
    "Think again 💔",
    "Are you sure? 🥺",
    "Don't do this 😭",
    "NOOO 😵",
  ];

  const [noIndex, setNoIndex] = useState(0);
  const [pos, setPos] = useState({
    top: "60%",
    left: "55%",
  });

  const moveNo = () => {
    setPos({
      top: Math.random() * 80 + "%",
      left: Math.random() * 80 + "%",
    });

    setNoIndex((prev) => (prev + 1) % noTexts.length);
  };

  return (
    <div className="question-page">
      <h1 className="question-title">Will you be my Valentine? 💖</h1>

      <button className="yes-btn" onClick={() => navigate("/celebration")}>
        YES 💚
      </button>

      <button
        className="no-btn"
        style={{ position: "absolute", ...pos }}
        onMouseEnter={moveNo}
        onClick={moveNo}
      >
        {noTexts[noIndex]}
      </button>
    </div>
  );
}

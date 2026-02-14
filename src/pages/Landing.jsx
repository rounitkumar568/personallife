import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Landing() {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          size: 10 + Math.random() * 15,
          duration: 6 + Math.random() * 4,
        },
      ]);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: heart.left + "%",
            fontSize: heart.size + "px",
            animationDuration: heart.duration + "s",
          }}
        >
          ❤️
        </span>
      ))}

      <div className="content">
        <h1>Hey Sneha ❤️</h1>
        <p>I made this just for you</p>
        <button onClick={() => navigate("/question")}>Click to Begin 💌</button>
      </div>
    </div>
  );
}

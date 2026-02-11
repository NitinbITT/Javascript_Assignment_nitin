import { useState } from "react";
import "./Styles/counter.css";
const Counter: React.FC = () => {
  const [counter, setCount] = useState(0);

  return (
    <>
      <h1>Counter using useState</h1>
      <div className="counter-container">
        <button
          className="counter-btn"
          onClick={() =>
            setCount((prevCount: number) => (prevCount > 0 ? prevCount - 1 : 0))
          }
        >
          -
        </button>

        <div className="counter-value">{counter}</div>

        <button
          className="counter-btn"
          onClick={() => setCount((prevCount: number) => prevCount + 1)}
        >
          +
        </button>
      </div>
    </>
  );
};

export default Counter;

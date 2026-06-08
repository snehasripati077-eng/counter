import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount(count + 1);
  };

  const decrementCount = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <div className="counter-card">

        <div className="header">
          <div className="logo">📚</div>

          <h1>MCA Productivity Counter</h1>

          <p>
            Track your daily coding progress
          </p>
        </div>

        <div className="count-display">
          {count}
        </div>

        <h2 className="current-count">
          Current Count: {count}
        </h2>

        <div className="button-group">

          <button
            className="increment"
            onClick={incrementCount}
          >
            ➕ Increment
          </button>

          <button
            className="decrement"
            onClick={decrementCount}
          >
            ➖ Decrement
          </button>

          <button
            className="reset"
            onClick={resetCount}
          >
            🔄 Reset
          </button>

        </div>

        <div className="status">
          {count >= 10
            ? "🔥 Great Progress! Keep Going!"
            : "🚀 Keep Learning!"}
        </div>

      </div>
    </div>
  );
}

export default App;
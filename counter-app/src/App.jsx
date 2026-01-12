import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1 className="title">✨ Stylish Counter ✨</h1>
      <div className="counter-card">
        <p className="count">{count}</p>
        <div className="buttons">
          <button className="btn increment" onClick={() => setCount(count + 1)}>
            +
          </button>
          <button className="btn decrement" onClick={() => setCount(count - 1)}>
            -
          </button>
          <button className="btn reset" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;


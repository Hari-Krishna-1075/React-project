import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => setInput("");

  const handleCalculate = () => {
    try {
      // ⚡ eval is fine for quick demos, but not for production
      setInput(String(eval(input)));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <h2>React Calculator</h2>
      <input className="display" type="text" value={input} readOnly />
      <div className="buttons">
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((btn) =>
          btn === "=" ? (
            <button key={btn} className="equals" onClick={handleCalculate}>
              {btn}
            </button>
          ) : (
            <button key={btn} onClick={() => handleClick(btn)}>
              {btn}
            </button>
          )
        )}
        <button className="clear" onClick={handleClear}>C</button>
      </div>
    </div>
  );
}

export default App;




import { useState } from "react";

function App() {
  const [value, setValue] = useState("");

  function calculate() {
    try {
      setValue(eval(value));
    } catch (error) {
      setValue("Error");
    }
  }

  return (
    <div className="calculator">
      <input type="text" value={value} readOnly />

      <div>
        <h1>Beginner's Calculator</h1>
      </div>

      <div className="buttons">
        <button onClick={() => setValue(value + "1")}>1</button>
        <button onClick={() => setValue(value + "2")}>2</button>
        <button onClick={() => setValue(value + "3")}>3</button>
        <button onClick={() => setValue(value + "+")}>+</button>

        <button onClick={() => setValue(value + "4")}>4</button>
        <button onClick={() => setValue(value + "5")}>5</button>
        <button onClick={() => setValue(value + "6")}>6</button>
        <button onClick={() => setValue(value + "-")}>-</button>

        <button onClick={() => setValue(value + "7")}>7</button>
        <button onClick={() => setValue(value + "8")}>8</button>
        <button onClick={() => setValue(value + "9")}>9</button>
        <button onClick={() => setValue(value + "*")}>*</button>

        <button onClick={() => setValue("")}>C</button>
        <button onClick={() => setValue(value + "0")}>0</button>
        <button onClick={() => calculate()}>=</button>
        <button onClick={() => setValue(value + "/")}>/</button>
      </div>
    </div>
  );
}

export default App;

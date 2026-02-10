import { useState } from "react";
import ButtonState from "./components/ButtonState";
import CounterButton from "./components/CounterButton";

function App() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount(prev => prev + 1);
  };

  return (
  <div>

    <div className="section">
      <div className="card">
        <h1>Desafío de Estado (useState)</h1>
        <ButtonState />
      </div>
    </div>

    <div className="section">
      <div className="card">
        <h1>Lifting State Up</h1>
        <CounterButton count={count} incrementar={incrementar} />
        <CounterButton count={count} incrementar={incrementar} />
      </div>
    </div>

  </div>
);

}

export default App;

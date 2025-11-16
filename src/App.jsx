import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset, back } from "./counterSlice";

export default function App() {
  const value = useSelector((state) => state.counter.value);
  const history = useSelector((state) => state.counter.history);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Значення: {value}</h1>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Скинути</button>
      <button onClick={() => dispatch(back())} disabled={history.length === 0}>
        Назад
      </button>

      <h2>Історія</h2>
      {history.length === 0 ? (<p>Порожньо</p>) : (
        <ul>
          {history.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

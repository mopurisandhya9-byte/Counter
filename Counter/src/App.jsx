import React from "react";
import { CounterClass } from "./programs/counter-class";
import CounterFunction from "./programs/counter-function";

function App() {
  return (
    <div>
      <h1>React Basics</h1>

      <CounterClass />

      <h2></h2>

      <CounterFunction />
    </div>
  );
}

export default App;
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

// let counterdsta=counter1(()=>{
//   if(count > 0){
//     setCount(count - 1);
//   }{
//     setCount(10);
//   }
// })

function App() {
  const [count, setCount] = useState(10);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount(count - 1)}>count is {count}</button>
      </div>
      <h1 className="font-bold underline text-5xl">Hello world!</h1>
    </>
  );
}

export default App;

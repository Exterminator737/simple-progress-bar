import React, { useState } from "react";
import "./index.css";
import ProgressBar from "./ProgressBar";

export default function App() {

  const [val, setVal] = useState(0)

  const setValuer = (e) => {
    setVal(e.target.value)
  }

  return (
    <>
      <div className="py-10 flex flex-col justify-center items-center">
        <h1 className="py-10 text-6xl">Progress bar</h1>
        
        <ProgressBar val={val}/>

        <form className="flex justify-center gap-20">
          <label htmlFor="html">Input Percentage:</label>
          <input className="border-2 rounded-full w-1/4 px-2 py-1" min={0} max={100} type="number" onChange={setValuer} />
        </form>
      </div>
    </>
  );
}

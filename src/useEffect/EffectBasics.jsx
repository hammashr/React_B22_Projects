import React, { useEffect, useState } from "react";

const EffectBasics = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    document.title = `(${count2} new messages)`;
  }, [count, count2]);
  return (
    <>
      <div className="container mx-auto text-center">
        <h1 className="text-9xl">{count}</h1>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-gray-700 text-white rounded-md px-4 py-2 hover:bg-gray-900 active:scale-95 cursor-pointer"
        >
          Increment
        </button>
      </div>

      <div className="container mx-auto text-center">
        <h1 className="text-9xl">{count2}</h1>
        <button
          onClick={() => setCount2(count2 + 1)}
          className="bg-gray-700 text-white rounded-md px-4 py-2 hover:bg-gray-900 active:scale-95 cursor-pointer"
        >
          Increment
        </button>
      </div>
    </>
  );
};

export default EffectBasics;

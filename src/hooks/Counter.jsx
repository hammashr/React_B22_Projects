import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container mx-auto text-center p-4 shadow-2xl">
        <h1
          className={`text-9xl ${
            count > 0
              ? "text-green-500"
              : count == 0
              ? "text-yellow-500"
              : "text-red-500"
          }`}
        >
          {count}
        </h1>
        <div className="gap-5 flex justify-center">
          <button
            onClick={() => setCount(count + 1)}
            className=" bg-gradient-to-bl from-blue-500 to-purple-500 text-white p-2 rounded mt-4 hover:bg-gradient-to-tl cursor-pointer active:scale-95"
          >
            Increment
          </button>
          <button
            onClick={() => setCount(0)}
            className="bg-gradient-to-bl from-gray-500 to-purple-500 text-white p-2 rounded mt-4 hover:bg-gradient-to-tl cursor-pointer active:scale-95"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(count - 1)}
            className="bg-gradient-to-bl from-red-500 to-purple-500 text-white p-2 rounded mt-4 hover:bg-gradient-to-tl cursor-pointer active:scale-95"
          >
            Decrement
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;

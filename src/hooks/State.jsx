import React, { useState } from "react";

const State = () => {
  const [title, setTitle] = useState("Assalam o Alikum");
  const myFunction = () => {
    if (title == "Assalam o Alikum") {
      setTitle("Walikum Salam");
    } else {
      setTitle("Assalam o Alikum");
    }
  };
  return (
    <>
      <div className="container mx-auto text-center p-4 shadow-2xl">
        <h1 className="text-9xl ">{title}</h1>
        <button
          onClick={myFunction}
          className="bg-gradient-to-bl from-blue-500 to-purple-500 text-white p-2 rounded mt-4 hover:bg-gradient-to-tl cursor-pointer active:scale-95"
        >
          Change Title
        </button>
      </div>
    </>
  );
};

export default State;

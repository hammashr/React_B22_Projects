import React, { useState } from "react";
import Sidebar from "./Sidebar";

const ActualScreen = () => {
  const [show, setShow] = React.useState(false);
  return (
    <>
      {/* passing prop here in parent to access in child */}
      <Sidebar dekhao={show} nadekhao={setShow} />
      <button
        onClick={() => setShow(!show)}
        className={`fixed top-3 left-1/2 -translate-x-1/2 py-2 px-3 my-0 active:scale-95  text-white rounded-lg shadow-lg ${
          show
            ? " bg-cyan-500 hover:bg-cyan-600"
            : "bg-gray-500 hover:bg-gray-600"
        } transition duration-300 cursor-pointer z-50`}
      >
        {show ? "Close" : "Open"} Sidebar
      </button>
    </>
  );
};

export default ActualScreen;

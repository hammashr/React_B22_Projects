import React from "react";

// receiving prop here in child from parent destructuring
const Sidebar = ({ dekhao, nadekhao }) => {
  return (
    <>
      <div
        className={`min-h-screen transition-all duration-400 bg-cyan-500 w-[60%]  md:w-[45%] lg:w-[35%] xl:w-[25%] ${
          dekhao ? "translate-x-0" : "-translate-x-full"
        }`}
      ></div>
    </>
  );
};

export default Sidebar;

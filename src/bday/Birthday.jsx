import React, { useState } from "react";
import { BsFillTrash3Fill } from "react-icons/bs";
import SingleBirthday from "./SingleBirthday";
import { bdays } from "./bdays"; // default export ho to
import { FiRefreshCcw } from "react-icons/fi";

const Birthday = () => {
  const [data, setData] = useState(bdays);
  const removeBirthday = (id) => {
    let newData = data.filter((item, index) => {
      return item.id !== id;
    });
    setData(newData);
  };
  return (
    <>
      <div className="container xl:w-[35%] lg:w-[45%] md:w-[55%] sm:w-[80%] shadow-2xl rounded-md mx-auto mt-10 p-5">
        <h1 className="text-3xl font-bold text-center mb-5">
          {data.length} Birthdays Today
        </h1>
        {data.map((item, index) => {
          return (
            <SingleBirthday remove={removeBirthday} key={index} {...item} />
          );
        })}

        <button
          onClick={data.length > 0 ? () => setData([]) : () => setData(bdays)}
          className={`${
            data.length > 0 ? "bg-red-500" : "bg-green-500"
          } text-white rounded-md px-4 py-2 flex justify-center items-center mt-5 w-[80%] mx-auto active:scale-95 ${
            data.length > 0 ? "hover:bg-red-700" : "hover:bg-green-700"
          } cursor-pointer`}
        >
          {data.length == 0 ? <FiRefreshCcw /> : <BsFillTrash3Fill />}
        </button>
      </div>
    </>
  );
};

export default Birthday;

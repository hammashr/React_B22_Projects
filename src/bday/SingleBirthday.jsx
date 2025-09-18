import React from "react";
import { BsFillTrash3Fill } from "react-icons/bs";

const SingleBirthday = ({ id, image, name, age, remove }) => {
  return (
    <>
      <div className="flex justify-between items-center my-3 mx-auto w-[80%]">
        <div className="flex justify-center items-center gap-3">
          <img
            src={image}
            alt=""
            className="w-16 h-16 rounded-full object-cover"
          />

          <div className="">
            <h2 className="text-2xl font-semibold">{name}</h2>
            <p className="text-gray-500">{age} years old</p>
          </div>
        </div>
        <button
          onClick={() => remove(id)}
          className="bg-red-500 text-white rounded-md active:scale-95 hover:bg-red-700 cursor-pointer px-3 py-2"
        >
          <BsFillTrash3Fill />
        </button>
      </div>
    </>
  );
};

export default SingleBirthday;

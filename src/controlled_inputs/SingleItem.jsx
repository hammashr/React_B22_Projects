import React from "react";
import { FaTrash } from "react-icons/fa";

const SingleItem = ({ name, onDelete }) => {
  return (
    <>
      <div className="p-5 shadow-2xl rounded-md flex flex-row justify-between items-center min-h-[80px] bg-white w-full">
        <h2 className="font-bold text-xl flex-1 text-left break-words whitespace-pre-line">
          {name}
        </h2>
        <button
          onClick={onDelete}
          className="flex items-center justify-center w-8 h-8 ml-2"
          title="Delete"
        >
          <FaTrash className="text-red-500 cursor-pointer hover:text-red-700 text-lg" />
        </button>
      </div>
    </>
  );
};

export default SingleItem;

import React, { useState, useRef } from "react";
import { IoIosArrowDropdown } from "react-icons/io";

const SingleAccordion = ({ id, question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        // setOpen(!open) is used to toggle the open state when the div is clicked
        onClick={() => setOpen(!open)}
        className="mx-auto mt-10 justify-between items-center shadow-xl p-4 cursor-pointer select-none
        xl:w-[35%] lg:w-[45%] md:w-[55%] sm:w-[80%] rounded-md "
      >
        <div className="flex justify-between items-center font-semibold">
          {id}. {question}
          <IoIosArrowDropdown
            className={`transition-all duration-400 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
        <p
          className={`my-1 text-gray-500 text-justify transition-all duration-300 ${
            open ? " h-[60px] overflow-hidden" : "h-0 overflow-hidden"
          }`}
        >
          {answer}
        </p>
      </div>
    </>
  );
};

export default SingleAccordion;

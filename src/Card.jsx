import React from "react";

const Card = ({ image, name, job }) => {
  return (
    <>
      <div className="p-5 mt-2 border-s-4 border-green-400 border border-e-0 border-t-0 border-b-0 rounded-md shadow gap-3 items-center justify-between">
        <div className="flex gap-3 items-center justify-between">
          <div className="flex gap-3 items-center">
            <img
              src={image}
              alt=""
              className="w-[70px] h-[70px] rounded-full object-cover border-green-400 border-2"
            />
            <div className="px-4">
              <h2 className="text-black font-bold">{name}</h2>
              <p className=" text-gray-400">{job}</p>
            </div>
          </div>
          <div className="h-[30px] w-[30px] bg-green-400 rounded-full"></div>
        </div>
      </div>
    </>
  );
};

export default Card;

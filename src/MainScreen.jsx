import React from "react";
import { GiSharpSmile } from "react-icons/gi";
import Card from "./Card";
import chats from "./chats";

const MainScreen = () => {
  return (
    <>
      <div className="container shadow-2xl xl:w-[25%] lg:w-[35%] md:w-[45%] sm:w-[70%] mx-auto mt-5">
        <div className="flex  bg-green-400 p-5 rounded-md">
          <div className="flex gap-5 justify-center items-center">
            <GiSharpSmile size={45} color="white" />
            <div className="">
              <h2 className="text-xl font-semibold text-white">
                Start A Conversation
              </h2>
              <p className="text-white">
                Hi! Click one of our member below to chat on
                <b className="text-lime-100">Whatsapp</b>
              </p>
            </div>
          </div>
        </div>
        <div className="p-5 text-gray-400 fw-semibold">
          <p className="fw-bold">
            The team typically replies in a few minutes.
          </p>
          {chats.map((item, index) => {
            return <Card key={item.id} {...item} />;
          })}
        </div>
      </div>
    </>
  );
};

export default MainScreen;

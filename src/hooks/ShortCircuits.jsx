import React, { useState } from "react";

const ShortCircuits = () => {
  const [text, setText] = useState("0");
  let andOperator = text && "Salam"; // if text is truthy, return "Salam" or agr text true nhe ha to kuch nhe print hoga.
  let orOperator = text || "Walikum Salam"; // if text is true then print text "Hello" and if it text is empty means no text then it will print "Walikum Salam" opposite to andOperator
  return (
    <>
      <h1 className="text-5xl text-center">{andOperator}</h1>
      <h1 className="text-5xl text-center">{orOperator}</h1>
    </>
  );
};

export default ShortCircuits;

import React from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import SingleAccordion from "./SingleAccordion";
import { faqs } from "./data";

const Accordions = () => {
  return (
    <>
      {faqs.map((item, index) => {
        return <SingleAccordion key={index} {...item} />;
      })}
    </>
  );
};

export default Accordions;

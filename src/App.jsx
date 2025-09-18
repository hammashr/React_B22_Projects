import React from "react";
import "./globals.css";
import MainScreen from "./MainScreen";
import State from "./hooks/State";
import Counter from "./hooks/Counter";
import ShortCircuits from "./hooks/ShortCircuits";
import Birthday from "./bday/Birthday";
import Accordions from "./accordions/Accordions";
import Sidebar from "./sidebar/Sidebar";
import ActualScreen from "./sidebar/ActualScreen";
import EffectBasics from "./useEffect/EffectBasics";
import Apis from "./Apis";
import ProductApis from "./products/ProductApis";
import Inputs from "./controlled_inputs/Inputs";

const App = () => {
  return (
    <>
      {/* <MainScreen /> */}
      {/* <State /> */}
      {/* <Counter /> */}
      {/* <ShortCircuits /> */}
      {/* <Birthday /> */}
      {/* <Accordions /> */}
      {/* <ActualScreen /> */}
      {/* <EffectBasics /> */}
      {/* <Apis /> */}
      {/* <ProductApis /> */}
      <Inputs />
    </>
  );
};

export default App;

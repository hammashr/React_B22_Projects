import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import MainScreen from "./MainScreen.jsx";
import State from "./hooks/State.jsx";
import Counter from "./hooks/Counter.jsx";
import ShortCircuits from "./hooks/ShortCircuits.jsx";
import Birthday from "./bday/Birthday.jsx";
import Accordions from "./accordions/Accordions.jsx";
import Sidebar from "./sidebar/Sidebar.jsx";
import ActualScreen from "./sidebar/ActualScreen.jsx";
import EffectBasics from "./useEffect/EffectBasics.jsx";
import Apis from "./Apis.jsx";
import ProductApis from "./products/ProductApis.jsx";
import Inputs from "./controlled_inputs/Inputs.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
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
  </StrictMode>
);

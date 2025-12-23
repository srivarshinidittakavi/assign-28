import React from "react";
import Component3 from "./Component3";

const Component2 = () => {
  // Does not consume context, just renders Component3
  return <Component3 />;
};

export default Component2;
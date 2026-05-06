import React from "react";
import logo from "../assets/logo.png";
import coin from "../assets/Currency.png";

const Navber = ({ availableBalance }) => {
  return (
    <div className="flex justify-between max-w-[1200px] mx-auto">
      <div>
        <img src={logo} alt="" />
      </div>
      <div className="flex items-center">
        <span>{availableBalance}</span>
        <span className="ml-2">Coin</span>
        <img src={coin} alt="" />
      </div>
    </div>
  );
};
React;
export default Navber;

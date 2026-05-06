import React, { useState } from "react";
import UserPc from "../../assets/Group.png";
import Flag from "../../assets/Vector.png";
import { toast } from "react-toastify";
const PlyerCard = ({
  plyers,
  setAvailableBalance,
  availableBalance,
  plyerParches,
  setPlyerParches,
}) => {
  //   console.log(setAvailableBalance);
  const [isSelected, setIsSelected] = useState(false);

  const handleSelected = (plyerData) => {
    const plyerConvert = parseInt(
      plyerData.price
        .split("BDT")
        .join("")
        .split("USD")
        .join("")
        .split(",")
        .join(""),
    );
    if (availableBalance < plyerConvert) {
      toast("Not enough coins 🔥");
      return;
    }
    if (plyerParches.length === 6) {
      toast("6 plyers all ready selected");
      return;
    }
    setIsSelected(true);
    setAvailableBalance(availableBalance - plyerConvert);
    setPlyerParches([...plyerParches, plyerData]);
  };
  return (
    <div>
      <div className="card bg-base-100 shadow-sm p-4">
        <figure>
          <img
            className="w-full h-[250px] object-cover"
            src={plyers.player_image}
            alt="Shoes"
          />
        </figure>
        <div className="mt-4">
          <div className="flex">
            <img src={UserPc} alt="" />
            <h2 className="card-title ml-2">{plyers.player_Name}</h2>
          </div>
          <div className="flex justify-between mt-4 border-b-1 border-gray-300 pb-3 ">
            <div className="flex gap-2 items-center">
              <img
                className="w-[20px] h-[20px] items-center"
                src={Flag}
                alt=""
              />
              <p>{plyers.player_Country}</p>
            </div>
            <button className="border-0 border-amber-100 p-1 bg-gray-200 rounded">
              {plyers.playing_role}
            </button>
          </div>

          <div className="flex justify-between font-bold mt-2">
            <span>Rating</span>
            <span>{plyers.rating}</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-semibold">{plyers.batting_style}</span>
            <span className="font-normal">{plyers.bowling_style}</span>
          </div>
          <div className="flex justify-between mt-2 items-center">
            <p>{plyers.price}</p>
            <button
              disabled={isSelected}
              onClick={() => {
                handleSelected(plyers);
              }}
              className={`border-0 border-amber-200 p-1 bg-gray-300 rounded ${isSelected === true ? "bg-red-100" : "dad"}`}
            >
              {isSelected === true ? "Selected" : "Choose player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
React;
export default PlyerCard;
React;

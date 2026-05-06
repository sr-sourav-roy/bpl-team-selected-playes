import React from "react";

const SelectedPlayer = ({ plyerPh, removePlayer }) => {
  //   console.log(plyerPh);
  const handlePlyer = () => {
    removePlayer(plyerPh);
  };
  return (
    <div>
      <div className="border-1 border-gray-300 flex justify-between items-center rounded-xl mt-4">
        <div className="flex p-3">
          <img
            className="w-[50px] h-[50px] rounded-2xl"
            src={plyerPh.player_image}
            alt=""
          />
          <div className="ml-2.5">
            <h2 className="font-bold">{plyerPh.player_Name}</h2>
            <p className="font-normal">{plyerPh.playing_role}</p>
          </div>
        </div>
        <div className="p-3">
          <img
            onClick={handlePlyer}
            src="https://i.ibb.co.com/Mksxh74c/Vector-1.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};
React;
export default SelectedPlayer;

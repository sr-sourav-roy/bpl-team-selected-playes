import React from "react";
// import SelectedPlayer from "../../SelectedPlayer/SelectedPlayer";

const Selected = ({ plyerParches, removePlayer, setToggle }) => {
  // console.log(plyerParches);
  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md max-w-[1200px] mx-auto mt-8">
      {plyerParches.length === 0 ? (
        <p className="text-center text-gray-500 font-semibold">
          No players selected yet!
        </p>
      ) : (
        plyerParches.map((p) => (
          <div
            key={p.player_Name}
            className="flex justify-between items-center border-b py-3"
          >
            <div>
              <h3 className="font-bold text-lg">{p.player_Name}</h3>
              <p className="text-sm text-gray-600">{p.price}</p>
            </div>
            <button
              onClick={() => removePlayer(p)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-200"
            >
              Remove
            </button>
          </div>
        ))
      )}

      {/* More button */}
      <div className="mt-6 text-center">
        <button
          onClick={() => setToggle(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-semibold transition duration-200"
        >
          More Players
        </button>
      </div>
    </div>
  );
};
React;
export default Selected;

import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";
import Availables from "./components/Availables/Availables";
import Selected from "./components/Selected/Selected";
import Navber from "./Navber/Navber";

const fetchPlyers = async () => {
  const res = await fetch("/plyers.json");
  return res.json();
};
const plyersPromise = fetchPlyers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(40000000);
  const [plyerParches, setPlyerParches] = useState([]);
  const removePlayer = (p) => {
    console.log(p);
    const filterData = plyerParches.filter(
      (ply) => ply.player_Name !== p.player_Name,
    );
    setPlyerParches(filterData);
    setAvailableBalance(
      availableBalance +
        parseInt(
          p.price
            .split("BDT")
            .join("")
            .split("USD")
            .join("")
            .split(",")
            .join(""),
        ),
    );
  };

  return (
    <>
      <Navber availableBalance={availableBalance}></Navber>
      <div className="max-w-[1200px] mx-auto flex justify-between items-center mt-10">
        <h2 className="font-bold text-2xl">
          {toggle === true
            ? "Available Players"
            : `Selected Player (${plyerParches.length}/6)`}
        </h2>
        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`border-1 py-3 px-4 border-gray-400 rounded-l-2xl border-r-0 ${toggle === true ? "bg-green-300" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`border-1 py-3 px-4 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-green-300" : ""}`}
          >
            Selected <span>({plyerParches.length})</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-lg"></span>
          }
        >
          <Availables
            plyerParches={plyerParches}
            setPlyerParches={setPlyerParches}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            plyersPromise={plyersPromise}
          ></Availables>
        </Suspense>
      ) : (
        <Selected
          setToggle={setToggle}
          removePlayer={removePlayer}
          plyerParches={plyerParches}
        ></Selected>
      )}
      <ToastContainer />
    </>
  );
}

export default App;

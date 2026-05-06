import React, { use } from "react";
import PlyerCard from "../PlyerCard/PlyerCard";

const Availables = ({
  plyersPromise,
  setAvailableBalance,
  availableBalance,
  plyerParches,
  setPlyerParches,
}) => {
  const plyersData = use(plyersPromise);
  // console.log(plyersData);
  return (
    <div className="max-w-[1200px] mx-auto mt-8 grid sm:grid-cols-1 md:grid-cols-3 gap-4">
      {plyersData.map((plyers) => (
        <PlyerCard
          plyerParches={plyerParches}
          setPlyerParches={setPlyerParches}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          plyers={plyers}
        ></PlyerCard>
      ))}
    </div>
  );
};

React;
export default Availables;

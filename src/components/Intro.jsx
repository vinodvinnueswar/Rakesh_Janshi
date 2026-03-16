import React from "react";
import Lanter from "../assets/images/Lanter.png";
import Ganesh from "../assets/images/ganesh.png";

const Intro = () => {
  return (
    <div className="introContainer">

      {/* Lanterns */}
      <img src={Lanter} alt="lantern" className="lantern leftLantern" />
      <img src={Lanter} alt="lantern" className="lantern rightLantern" />

      <div className="invitationCard">

        {/* Ganesh Divine Icon */}
        <div className="ganeshWrapper">
          <div className="ganeshGlow"></div>
          <img src={Ganesh} alt="Ganesh" className="ganeshIcon"/>
        </div>

        <p className="inviteText">
          Together With Their Families
        </p>

        <h1 className="coupleNames">
          Rakesh & Janshi
        </h1>

        <p className="subText">
          Request the honour of your presence
          <br/>
          at their wedding celebration
        </p>

        <div className="divider"></div>

        <div className="saveDateSection">

          <p className="saveTitle">
            Save the Date
          </p>

          <p className="dateText">
            30 May 2026
          </p>

        </div>

      </div>

    </div>
  );
};

export default Intro;
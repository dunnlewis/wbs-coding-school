import { useState } from "react";
import LightBulb from "./components/LightBulb.jsx";

const MAX_USES = 10;

const App = () => {
  const [isOn, setIsOn] = useState(false);
  const [timesOn, setTimesOn] = useState(0);

  const isLocked = !isOn && timesOn >= MAX_USES;

  const handleSwitch = () => {
    // TODO: toggle the bulb.
    const newIsOn = !isOn;
    // - Turning OFF: always allowed.
    // - Turning ON: if timesOn has reached MAX_USES, alert() and stop.
    //   Otherwise turn it on AND add 1 to timesOn.
    if (!newIsOn || timesOn < MAX_USES) {
      setIsOn(newIsOn);
      if (newIsOn && timesOn < MAX_USES) {
        setTimesOn(timesOn + 1);
      }
    }
  };

  const handleReset = () => {
    setTimesOn(0);
    setIsOn(false);
  };

  return (
    <>
      <button onClick={handleSwitch}>
        {isLocked ? "Locked" : isOn ? "Turn off" : "Turn on"}
      </button>
      <button onClick={handleReset}>Reset</button>
      <p style={{ color: isLocked ? "red" : "black" }}>
        Turned on {timesOn} / {MAX_USES} times
      </p>
      <LightBulb isOn={isOn} />
    </>
  );
};

export default App;

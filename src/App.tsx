import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import RunawayButton from "./components/RunAwayButton";

function App() {
  const [yes, setYes] = useState(false);

  function onYesClick() {
    setYes(true);
  }

  function onNoClick() {
    setYes(false);
  }

  return (
    <div className="p-5 flex flex-col gap-5 justify-center items-center h-screen">
      {!yes ? (
        <Card title="Will you be my Valentine?" subtitle="" desc="">
          <div className="w-full rounded-2xl flex gap-5 items-center justify-center bg-(--coolor-secondary) px-5 py-10">
            <Button text="Yes" onClick={onYesClick} />
            <RunawayButton text="No" />
          </div>
        </Card>
      ) : (
        <Card
          title="February 14th, 2026 - 6pm"
          subtitle="I'll pick you up"
          desc="( here's a real depiction of my heart )"
        >
          <img
            onClick={() => onNoClick()}
            src="icons/heart.png"
            className="w-20 h-20 hover:cursor-pointer"
          />
        </Card>
      )}
    </div>
  );
}

export default App;

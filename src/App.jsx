import React, { useState } from "react";
import OpenScreen from "./components/OpenScreen";
import Home from "./pages/Home";
import './App.css'

function App() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      {!opened && <OpenScreen onUnlock={() => setOpened(true)} />}
      {opened && <Home />}
    </>
  );
}

export default App;
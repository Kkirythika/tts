
import React from "react";
import TTSPlayer from "./tts player";

function App() {
  const sampleText = "Vikaspedia empowers rural knowledge dissemination.";

  return (
    <div>
      <h1>Text to Speech</h1>
      <TTSPlayer text={sampleText} />
    </div>
  );
}

export default App;

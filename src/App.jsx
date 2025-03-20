import { useState } from "react";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("Greeting Message");

  const handleThaiGreeting = () => {
    setGreeting("สวัสดี");
  };

  const handleEnglishGreeting = () => {
    setGreeting("Hi!");
  };

  const handleChineseGreeting = () => {
    setGreeting("你好!");
  };

  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      <div className="buttons">
        <button onClick={handleThaiGreeting}>สวัสดี!</button>
        <button onClick={handleEnglishGreeting}>Hi!</button>
        <button onClick={handleChineseGreeting}>你好!</button>
      </div>
    </div>
  );
}

export default App;

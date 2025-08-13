import "./App.css";
import { useState } from "react";

function App() {
  const [greeting, setGreeting] = useState("Greeting Message");

  const handleGreetingChange = (newGreeting) => {
    setGreeting(newGreeting);
  };

  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      <div className="buttons">
        <button onClick={() => handleGreetingChange("สวัสดี")}>สวัสดี!</button>
        <button onClick={() => handleGreetingChange("Hi!")}>Hi!</button>
        <button onClick={() => handleGreetingChange("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react"
import "./App.css";

function App() {
  //สร้าง state เพื่อเก็บข้อมูลที่จะแสดง
  const [ greeting, setGreeting] = useState("Greeting Message");

  //ใช้ .map  นำค่าที่จะใช้มาประการตัวแปรใหม่ให้อยู่ใน array 
  // const languageList =["สวัสดี!", "Hi!", "你好!"]
  
  const handleClick =(text) => {
    setGreeting(text)
  }
  return (
    <div className="App">
      {/* นำตัวแปรมาแสดงผลแทนการเขียนข้อความตรงๆ */}
      <div className="greeting-container">{greeting}</div>
      <div className="buttons">
        {/* เมื่อคลิกปุ่มจะเปลี่ยนข้อความ */}
        {/* <button onClick={() => setGreeting("สวัสดี")}>สวัสดี!</button>
        <button onClick={() => setGreeting("Hi!")}>Hi!</button>
        <button onClick={() => setGreeting("你好!")}>你好!</button> */}

        <button onClick={() => handleClick("สวัสดี")}>สวัสดี!</button>
        <button onClick={() => handleClick("Hi!")}>Hi!</button>
        <button onClick={() => handleClick("你好!")}>你好!</button>

        {/* 3. ใช้ .map() เพื่อแปลง Array ของข้อความ ให้กลายเป็นปุ่ม JSX
        {languageList.map((item,index) => (
          <button key={index}
          onClick ={() => handleClick(item)}
          >
            {item}
          </button>
        ))} */}
      </div>
    </div>
  );
}

export default App;

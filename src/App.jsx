import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/navbar";
import Section1 from "./Components/section1";
import Section2 from "./Components/section2";
import Section3 from "./Components/section3";
import Enrolly from "./Components/Enrolly";
import AboutUs from "./Components/AboutUs";
import Chat from "./Components/Chat";

function Home() {
  return (
    <>
      <Section1 />
      <Section2 />
      <Section3 />
    </>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enrolly" element={<Enrolly />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </Router>
  );
}

export default App;

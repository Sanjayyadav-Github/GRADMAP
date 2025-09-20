import React, { useEffect, useRef, useState } from "react";
import EnrollyIMG from "../assets/Enrollyimg.webp";
import Enrolly1 from "./Enrolly1";



const Enrolly = () => {

  return (
    <section className="w-full min-h-screen p-2 overflow-hidden">
      <div className="w-full h-full p-2 flex flex-col items-center justify-around">
        <div className="w-full h-40 flex items-center justify-center text-6xl tracking-wider text-[#90E0EF] font-semibold ">
          <h1>Enrolly</h1>
        </div>
        <div className="relative w-full h-[28rem] rounded-3xl ml-36 font-medium text-white py-10 px-14 glassMorphism">
          <div className="w-full text-3xl -ml-5 mt-8 h-auto drop-shadow-[0_0_1px_#fff]">
            <p>
              Our AI isn’t just one tool — it’s built with different models that
              work together to <br /> guide you. From choosing the right
              university to planning your career, <br /> our AI adapts to your
              needs and supports you at every step.
            </p>
          </div>
          <div className="mt-6 text-3xl -ml-5 drop-shadow-[0_0_1px_#fff]">
            <p>With Enrolly, you can:</p>
          </div>
          <ul className="mt-6 text-3xl ml-8 list-disc drop-shadow-[0_0_1px_#fff]">
            <li>Chat for instant answers.</li>
            <li>Learn with personalized insights.</li>
            <li>Plan your journey stress-free.</li>
            <li>Grow towards your dream career.</li>
          </ul>
        </div>
        <img
          src={EnrollyIMG}
          alt="robot img"
          loading="lazy"
          className="absolute h-[27rem] right-0 drop-shadow-[0_0_2px_#fff] bottom-1"
        />
      </div>

      <Enrolly1 />

      
    </section>
  );
};

export default Enrolly;

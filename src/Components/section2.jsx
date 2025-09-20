import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowAltCircleRight } from "@fortawesome/free-solid-svg-icons";
import Bottomimg from "../assets/img3.webp";

const section2 = () => {
  return (
    <section className="min-h-screen w-full flex items-start justify-center  overflow-hidden relative">
      <div className=" w-[60%] h-[32rem] mt-2 flex flex-col items-center justify-around">
        <div className=" w-full h-96 flex flex-col items-center justify-around">
          <h1 className="text-[4rem] font-semibold tracking-wide bg-clip-text text-transparent bg-gradient-to-br from-[#90E0EF] via-[#03045E] to-[#03045E] [-webkit-text-stroke:1.5px_#03045E] [paint-order:stroke_fill]">Our Mission</h1>
          <h2 className="text-center text-[2.5rem] font-medium tracking-wide bg-clip-text text-transparent bg-gradient-to-br from-[#90E0EF] via-[#03045E] to-[#03045E] [-webkit-text-stroke:0.8px_#03045E] [paint-order:stroke_fill]">
            We use AI to make university <br /> choices clear and career <br /> paths simple
            for every <br /> student.
          </h2>
        </div>
        <button className="w-48 h-12 rounded-full text-lg text-[#CAF0F8] font-semibold bg-[#252C72] hover:bg-[#0077B6] transition-all duration-200">
          Know More
          <FontAwesomeIcon
            icon={faArrowAltCircleRight}
            className="ml-2 text-[#CAF0F8] "
          />
        </button>
      </div>
      <img src={Bottomimg} alt="img" className="absolute bottom-10 -right-8" />
    </section>
  );
};

export default section2;
 
import React from "react";
import Heroimg from "../assets/heroimg.webp";
import Sideimg from "../assets/sideimg.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowAltCircleRight } from "@fortawesome/free-solid-svg-icons";

const section1 = () => {
  return (
    <section className="w-full min-h-screen flex items-start justify-center relative">

      <div className="bg-slate-200 h-96 w-96 opacity-30 rounded-full absolute top-0 left-40 blur-[120px] animate-spin transition-transform duration-75"></div>
      <div className="bg-slate-200 h-96 w-96 opacity-30 rounded-full absolute top-32 left-96 blur-[120px] animate-spin transition-transform duration-75"></div>
      <div className="bg-slate-200 h-96 w-96 opacity-30 rounded-full absolute top-32 right-0 blur-[120px] transition-transform duration-75"></div>
      <div className="bg-slate-200 h-96 w-96 opacity-30 rounded-full absolute top-32 right-0 blur-[120px] transition-transform duration-75"></div>


      <div className="border glassMorphism text-white w-[95%] h-[65vh] rounded-[5rem] grid grid-cols-2 p-2 gap-2 mt-20 z-20">
        <div className="rounded-[5rem] flex flex-col items-center justify-around">
          <div className="full text-center text-3xl text-[#89C2D9] stroke-[#000000] font-medium">
            <h1>
              “Get personalized answers about universities,
              <br /> roadmaps, jobs & more.”
            </h1>
          </div>
          <div className="w-full h-56 text-[#CAF0F8] flex flex-col items-center justify-around text-center text-5xl font-semibold -mt-32">
            <h1>
              Confused about colleges?
              <br /> Let Enrolly guide you.
            </h1>
            <button className="w-48 h-12 rounded-full text-lg bg-[#252C72] hover:bg-[#0077B6] transition-all duration-200">
              Chat with Enrolly
               <FontAwesomeIcon icon={faArrowAltCircleRight} className='text-[#CAF0F8] ml-2' />
            </button>
          </div>
        </div>
        <div className="rounded-[5rem] flex items-end justify-end">
          <img src={Heroimg} alt="hero img" className=" h-[55vh] absolute -right-9 -bottom-[0.18rem]" />
        </div>
      </div>

      <img src={Sideimg} alt="side img" className="absolute z-10 top-96 left-0 opacity-85" />

    
    </section>
  );
};

export default section1;

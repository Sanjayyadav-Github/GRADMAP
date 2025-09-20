import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DemoVideo from "../assets/videos/demovideo.mp4";
import Sideimg from "../assets/sideimg.webp";
import Bottomimg from "../assets/img3.webp";

const Section3 = () => {
  const textBoxRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const paragraphs = textBoxRef.current.querySelectorAll("p");

    gsap.set(paragraphs, {
      xPercent: 100,
      opacity: 0,
      position: "absolute",
      width: "100%",
      top: 0,
      left: 0,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: textBoxRef.current,
        start: "top 40%",
        // markers: true,
      },
      repeat: -1, // infinite loop
      repeatDelay: 1, // wait before restarting
      defaults: { ease: "power3.inOut" },
      onRepeat: () => {
        gsap.set(paragraphs, { xPercent: 100, opacity: 0 });
      },
    });

    paragraphs.forEach((p) => {
      tl.to(p, {
        xPercent: 0,
        opacity: 1,
        duration: 1,
      }).to(p, {
        xPercent: -100,
        opacity: 0,
        duration: 1,
        delay: 2,
      });
    });
  }, []);

  return (
    <section className="min-h-screen w-full flex items-center justify-center relative">
      <div className="w-[80%] h-[80vh] flex flex-col items-center justify-start p-2">
        <div
          className="w-full h-16 flex items-center justify-center text-[3.5rem] font-semibold
        bg-clip-text text-transparent bg-gradient-to-br from-[#90E0EF] via-[#03045E] to-[#03045E] [-webkit-text-stroke:1.5px_#03045E] [paint-order:stroke_fill]"
        >
          <h1>How it works?</h1>
        </div>
        <div
          ref={textBoxRef}
          className="relative overflow-hidden w-full h-[30%] mt-5 text-3xl font-medium flex items-center justify-center text-center"
        >
          <p className="gradient-text">
            With Enrolly, there’s no need to feel confused—just ask your
            question and Enrolly will always be there with the answer.
          </p>

          <p className="gradient-text">
            Chat with Enrolly – Find the right university, career path, or job
            opportunities instantly.
          </p>
          <p className="gradient-text">
            Learn with Enrolly – Get guided like a personal tutor with extra
            skills, study help, and university-specific insights.
          </p>
          <p className="gradient-text">
            Build with Enrolly – Strengthen your future by creating a resume,
            projects, and portfolio that match today’s job market.
          </p>
          <p className="gradient-text">
            Enrolly makes your entire journey—from choosing a college to shaping
            your career—easy, clear, and stress-free.
          </p>
        </div>
        <div className="mt-6 h-[65%] z-50">
          <video src={DemoVideo} className="w-full h-full rounded-xl" autoPlay muted loop></video>
        </div>
      </div>
       <img src={Sideimg} alt="side img" className="absolute z-10 top-16 left-0 opacity-60 h-[90vh]" />
          <img src={Bottomimg} alt="img" className="absolute bottom-0 right-56 h-[60vh] z-10 opacity-65" />
    </section>
  );
};

export default Section3;

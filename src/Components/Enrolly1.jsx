import React, { useEffect, useRef, useState } from "react";
import Chatbot1 from "../assets/chatbot1.webp";
import Chatbot2 from "../assets/chatbot2.webp";
import Chatbot3 from "../assets/chatbot3.webp";
import Hero2 from "../assets/hero2.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Enrolly1 = () => {
  const containerRef = useRef(null);

  const botRef = useRef(null);
  const imgRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const aTagRef = useRef(null);

  const botRefCard1 = useRef(null);
  const imgRefCard1 = useRef(null);
  const titleRefCard1 = useRef(null);
  const descRefCard1 = useRef(null);

  const botRefCard2 = useRef(null);
  const imgRefCard2 = useRef(null);
  const titleRefCard2 = useRef(null);
  const descRefCard2 = useRef(null);

  const [expanded, setExpanded] = useState(false);
  const [expanded1, setExpanded1] = useState(false);
  const [expanded2, setExpanded2] = useState(false);

  // Card 1 animation
  useEffect(() => {
       gsap.set([descRef.current, aTagRef.current], { opacity: 0, y: 20 });

    gsap.to(botRef.current, {
      width: "60rem",
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 40%",
        end: "top 30%",
        scrub: true,
        // markers: true,
        onEnter: () => setExpanded(true),
        onLeaveBack: () => setExpanded(false),
      },
    });

    gsap.to(imgRef.current, {
      x: "-50%",
      duration: 0.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 39.5%",
        end: "top 30%",
        // markers: true,
        scrub: true,
      },
    });

    gsap.fromTo(
      titleRef.current,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 38%",
          end: "top 30%",
          scrub: true,
        },
      }
    );
  }, []);

  const handleExpand = () => {
    setExpanded((prev) => !prev);
  };

  const handleHover = () => {
    if (!expanded) return;

    gsap.to(titleRef.current, {
      y: "-8rem",
      duration: 0.3,
      ease: "power2.inOut",
    });

    gsap.to(descRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: "expo.inOut",
    });

    gsap.to(aTagRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "expo.inOut",
    });
  };

  const handleHoverOut = () => {
    if (expanded) {
      gsap.to(titleRef.current, {
        y: "0rem",
        duration: 0.3,
        ease: "back.inOut",
      });

      gsap.to(descRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
      });

      gsap.to(aTagRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "expo.inOut",
      });
    }
  };

// card 2
  useEffect(() => {
       gsap.set([descRefCard1.current], { opacity: 0, y: 20 });

    gsap.to(botRefCard1.current, {
      width: "60rem",
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: botRefCard1.current,
        start: "top 60%",
        end: "top 55%",
        scrub: true,
        // markers: true,
        onEnter: () => setExpanded1(true),
        onLeaveBack: () => setExpanded1(false),
      },
    });

    gsap.to(imgRefCard1.current, {
      x: "50%",
      duration: 0.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: botRefCard1.current,
        start: "top 59.5%%",
        end: "top 50%",
        // markers: true,
        scrub: true,
      },
    });

    gsap.fromTo(
      titleRefCard1.current,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: botRefCard1.current,
          start: "top 58%",
          end: "top 50%",
          scrub: true,
        },
      }
    );
  }, []);

  const handleExpand1 = () => {
    setExpanded1((prev) => !prev);
  };

  const handleHover1 = () => {
    if (!expanded1) return;

    gsap.to(titleRefCard1.current, {
      y: "-5rem",
      duration: 0.3,
      ease: "power2.inOut",
    });

    gsap.to(descRefCard1.current, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: "expo.inOut",
    });

  };

  const handleHoverOut1 = () => {
    if (expanded1) {
      gsap.to(titleRefCard1.current, {
        y: "0rem",
        duration: 0.3,
        ease: "back.inOut",
      });

      gsap.to(descRefCard1.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
      });

    }
  };

// card 3
  useEffect(() => {
       gsap.set([descRefCard2.current], { opacity: 0, y: 20 });

    gsap.to(botRefCard2.current, {
      width: "60rem",
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: botRefCard2.current,
        start: "top 80%",
        end: "top 70%",
        scrub: true,
        // markers: true,
        onEnter: () => setExpanded2(true),
        onLeaveBack: () => setExpanded2(false),
      },
    });

    gsap.to(imgRefCard2.current, {
      x: "-50%",
      duration: 0.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: botRefCard2.current,
        start: "top 79.5%",
        end: "top 70%",
        // markers: true,
        scrub: true,
      },
    });

    gsap.fromTo(
      titleRefCard2.current,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: botRefCard2.current,
          start: "top 79.5%",
          end: "top 70%",
          scrub: true,
        },
      }
    );
  }, []);

  const handleExpand2 = () => {
    setExpanded2((prev) => !prev);
  };

  const handleHover2 = () => {
    if (!expanded2) return;

    gsap.to(titleRefCard2.current, {
      y: "-4rem",
      duration: 0.3,
      ease: "power2.inOut",
    });

    gsap.to(descRefCard2.current, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: "expo.inOut",
    });

  };

  const handleHoverOut2 = () => {
    if (expanded2) {
      gsap.to(titleRefCard2.current, {
        y: "0rem",
        duration: 0.3,
        ease: "back.inOut",
      });

      gsap.to(descRefCard2.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
      });
    }
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-around">
      <div
        ref={containerRef}
        className="w-full h-96 flex items-center justify-center"
      >
        <div
          ref={botRef}
          className="w-[30rem] h-[20rem] p-4 border cursor-pointer bg-[#2F3478] rounded-s-3xl flex items-center justify-center rounded-t-3xl bg-contain relative overflow-hidden"
        >
          <img
            ref={imgRef}
            src={Chatbot1}
            alt="chat img"
            loading="lazy"
            className="h-64 transition-all"
          />

          <div
            onMouseEnter={handleHover}
            onMouseLeave={handleHoverOut}
            className="absolute right-0 text-white flex flex-col items-center justify-center w-[50%] p-3 h-full"
          >
            <h1
              ref={titleRef}
              className="font-bold text-5xl opacity-0 absolute"
            >
              Chat with Enrolly
            </h1>
            <p
              ref={descRef}
              className="opacity-0 relative mt-20 text-lg font-medium text-left"
            >
              Your personal guide to explore the right university and career
              path. With Enrolly, you can instantly access detailed university
              data, authentic student reviews, course insights, and job
              opportunities—all in one place. Whether you’re confused about
              which college to choose or what career field to step into, Enrolly
              is here to answer your questions and clear the fog.
            </p>
            <Link
              ref={aTagRef}
              to="/chat"
              className="opacity-0 border mb-14 rounded-2xl h-10 w-32 text-center"
            >
              Try Now →
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full h-full relative">
        <img
          src={Hero2}
          alt="hero img 2"
          loading="lazy"
          className="w-full h-[95vh] absolute z-10"
        />

        <div className="w-full h-screen">
          <div className="absolute top-5 text-white left-16 text-5xl font-bold w-full h-20 flex items-center justify-start">
            <h1>Future Projects</h1>
          </div>

          <div className="absolute z-50 top-[15%] flex flex-col items-center justify-around w-full h-[80vh]">
            <div ref={botRefCard1} className="w-[30rem] h-[20rem] mr-60 p-4 border cursor-pointer bg-[#2F3478] rounded-e-3xl flex items-center justify-center rounded-b-3xl bg-contain relative overflow-hidden">
              <img
                ref={imgRefCard1}
                src={Chatbot2}
                alt="chat img"
                loading="lazy"
                className="h-64 transition-all"
              />

              <div
                onMouseEnter={handleHover1}
                onMouseLeave={handleHoverOut1}
                className="absolute left-0 text-white flex items-center justify-center w-[50%] p-3 h-full"
              >
                <h1
                  ref={titleRefCard1}
                  className="font-bold text-5xl opacity-0 absolute"
                >
                  Learn with Enrolly
                </h1>
                <p
                  ref={descRefCard1}
                  className="opacity-0 relative mt-16 ml-6 font-medium text-left text-lg"
                >
                  Learn with Enrolly is your personal study buddy – guiding you
                  through PYQs, exams, projects, and assignments while also
                  helping you grow your knowledge with curated notes, resources,
                  and easy-to-access learning support.
                </p>
              </div>
            </div>

            <div
              ref={botRefCard2}
              className="w-[30rem] h-[20rem] ml-60 mt-6 p-4 border cursor-pointer bg-[#2F3478] rounded-s-3xl flex items-center justify-center rounded-t-3xl bg-contain relative overflow-hidden"
            >
              <img
                ref={imgRefCard2}
                src={Chatbot3}
                alt="chat img"
                loading="lazy"
                className="h-64 transition-all"
              />

              <div
                onMouseEnter={handleHover2}
                onMouseLeave={handleHoverOut2}
                className="absolute right-0 text-white flex flex-col items-center justify-center w-[50%] p-3 h-full"
              >
                <h1
                  ref={titleRefCard2}
                  className="font-bold text-5xl opacity-0 absolute"
                >
                  Build with Enrolly
                </h1>
                <p
                  ref={descRefCard2}
                  className="opacity-0 relative mt-16 font-medium text-lg text-left ml-6"
                >
                  Build with Enrolly helps students strengthen their resumes by
                  suggesting real-world projects, guiding skill-enhancement,
                  checking their work, and offering personalized roadmaps to
                  stay industry-ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Enrolly1;

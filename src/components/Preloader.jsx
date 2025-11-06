import { useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Preloader = ({ onComplete }) => {
  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500);
      },
    });

    tl.to(".preloader-text", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    })
      .to(".preloader-bar", {
        scaleX: 1,
        duration: 1.5,
        ease: "power2.inOut",
      })
      .to(".preloader", {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
      });
  }, []);

  return (
    <div className="preloader fixed inset-0 bg-dark-brown z-[100] flex flex-col items-center justify-center">
      <div className="preloader-text opacity-0 translate-y-10">
        <h1 className="text-milk text-6xl md:text-8xl font-bold uppercase tracking-tight mb-8">
          SPYLT
        </h1>
        <p className="text-milk-yellow text-center font-paragraph text-lg">
          Loading deliciousness...
        </p>
      </div>
      <div className="w-64 h-1 bg-milk-yellow/20 rounded-full mt-12 overflow-hidden">
        <div
          className="preloader-bar h-full bg-light-brown origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
};

export default Preloader;
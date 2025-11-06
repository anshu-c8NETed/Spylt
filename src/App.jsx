import { useEffect, useRef } from "react";
import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import MessageSection from "./sections/MessageSection";
import FlavorSection from "./sections/FlavorSection";
import { useGSAP } from "@gsap/react";
import NutritionSection from "./sections/NutritionSection";
import BenefitSection from "./sections/BenefitSection";
import TestimonialSection from "./sections/TestimonialSection";
import FooterSection from "./sections/FooterSection";
import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import { useState } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useGSAP(() => {
    if (!isLoading) {
      ScrollSmoother.create({
        smooth: 2,
        effects: true,
        smoothTouch: 0.1,
      });
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      <Cursor />
      <main className={isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}>
        <NavBar />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <HeroSection />
            <MessageSection />
            <FlavorSection />
            <NutritionSection />
            <div>
              <BenefitSection />
              <TestimonialSection />
            </div>
            <FooterSection />
          </div>
        </div>
      </main>
    </>
  );
};

export default App;
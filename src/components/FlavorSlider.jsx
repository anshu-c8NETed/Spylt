import { useGSAP } from "@gsap/react";
import { flavorlists } from "../constants";
import gsap from "gsap";
import { useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";

const FlavorSlider = () => {
  const sliderRef = useRef();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth;

    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount + 1500}px`,
          scrub: true,
          pin: true,
        },
      });

      tl.to(".flavor-section", {
        x: `-${scrollAmount + 1500}px`,
        ease: "power1.inOut",
      });
    }

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });

    titleTl
      .to(".first-text-split", {
        xPercent: -30,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -22,
          ease: "power1.inOut",
        },
        "<"
      )
      .to(
        ".second-text-split",
        {
          xPercent: -10,
          ease: "power1.inOut",
        },
        "<"
      );

    // Animate flavor cards on scroll
    gsap.utils.toArray(".flavor-card").forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 100,
        rotation: 0,
        duration: 1,
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 50%",
          scrub: 1,
        },
      });
    });
  }, [isTablet]);

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
    gsap.to(`.flavor-card-${index} .drinks`, {
      scale: 1.1,
      duration: 0.5,
      ease: "power2.out",
    });
    gsap.to(`.flavor-card-${index} .elements`, {
      scale: 1.05,
      rotation: 5,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index) => {
    setHoveredIndex(null);
    gsap.to(`.flavor-card-${index} .drinks`, {
      scale: 1,
      duration: 0.5,
      ease: "power2.out",
    });
    gsap.to(`.flavor-card-${index} .elements`, {
      scale: 1,
      rotation: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorlists.map((flavor, index) => (
          <div
            key={flavor.name}
            className={`flavor-card flavor-card-${index} relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${flavor.rotation} cursor-pointer overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(162,104,51,0.4)]`}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <img
              src={`/images/${flavor.color}-bg.svg`}
              alt=""
              className="absolute bottom-0 w-full transition-transform duration-700"
            />

            <img
              src={`/images/${flavor.color}-drink.webp`}
              alt=""
              className="drinks transition-transform duration-700"
            />

            <img
              src={`/images/${flavor.color}-elements.webp`}
              alt=""
              className="elements transition-transform duration-700"
            />

            <h1 className="transition-all duration-300">{flavor.name}</h1>

            {hoveredIndex === index && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ParallaxText = ({ text, speed = 1, direction = 1 }) => {
  const textRef = useRef(null);

  useGSAP(() => {
    gsap.to(textRef.current, {
      x: direction * 100 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });

  return (
    <div ref={textRef} className="overflow-hidden">
      <h1 className="whitespace-nowrap">{text}</h1>
    </div>
  );
};

export default ParallaxText;
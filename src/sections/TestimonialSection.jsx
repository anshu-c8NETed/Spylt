import { useRef, useState } from "react";
import { cards } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TestimonialSection = () => {
  const vdRef = useRef([]);
  const [activeCard, setActiveCard] = useState(null);

  useGSAP(() => {
    gsap.set(".testimonials-section", {
      marginTop: "-140vh",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top bottom",
        end: "200% top",
        scrub: true,
      },
    });

    tl.to(".testimonials-section .first-title", {
      xPercent: 70,
    })
      .to(
        ".testimonials-section .sec-title",
        {
          xPercent: 25,
        },
        "<"
      )
      .to(
        ".testimonials-section .third-title",
        {
          xPercent: -50,
        },
        "<"
      );

    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "10% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
      },
    });

    pinTl.from(".vd-card", {
      yPercent: 150,
      stagger: 0.2,
      ease: "power1.inOut",
    });
  });

  const handlePlay = (index) => {
    setActiveCard(index);
    const video = vdRef.current[index];
    video.play();
    
    // Animate active card
    gsap.to(`.vd-card-${index}`, {
      scale: 1.05,
      zIndex: 100,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handlePause = (index) => {
    setActiveCard(null);
    const video = vdRef.current[index];
    video.pause();
    
    // Reset card animation
    gsap.to(`.vd-card-${index}`, {
      scale: 1,
      zIndex: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <section className="testimonials-section" id="reviews">
      <div className="absolute size-full flex flex-col items-center pt-[5vw]">
        <h1 className="text-black first-title">What's</h1>
        <h1 className="text-light-brown sec-title">Everyone</h1>
        <h1 className="text-black third-title">Talking</h1>
      </div>

      <div className="pin-box">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card vd-card-${index} ${card.translation} ${card.rotation} relative group`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            />
            
            {/* Overlay with name */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 transition-opacity duration-300 ${activeCard === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
              <div className="text-white">
                <p className="text-2xl font-bold mb-2">{card.name}</p>
                <p className="text-sm font-paragraph opacity-80">SPYLT Enthusiast</p>
              </div>
            </div>

            {/* Play indicator */}
            {activeCard !== index && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <img src="/images/play.svg" alt="Play" className="w-8 h-8 ml-1" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
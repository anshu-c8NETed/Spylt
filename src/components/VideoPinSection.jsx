import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import { useState } from "react";

const VideoPinSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      });
    }

    // Continuous rotation for circle text
    gsap.to(".spin-circle", {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
    });
  }, [isMobile]);

  const handlePlayClick = () => {
    const video = document.querySelector(".vd-pin-section video");
    if (video.paused) {
      video.play();
      setIsPlaying(true);
      gsap.to(".play-btn", {
        opacity: 0,
        scale: 0,
        duration: 0.3,
      });
    } else {
      video.pause();
      setIsPlaying(false);
      gsap.to(".play-btn", {
        opacity: 1,
        scale: 1,
        duration: 0.3,
      });
    }
  };

  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video src="/videos/pin-video.mp4" playsInline muted loop />

        <div className="abs-center md:scale-100 scale-200" onClick={handlePlayClick}>
          <img src="/images/circle-text.svg" alt="" className="spin-circle" />
          <div className="play-btn">
            <img
              src="/images/play.svg"
              alt=""
              className="size-[3vw] ml-[.5vw]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;
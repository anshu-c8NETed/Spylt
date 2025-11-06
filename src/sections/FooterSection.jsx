import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState } from "react";

const FooterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    gsap.from(".footer-content", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top 80%",
      },
    });

    gsap.to(".footer-drink", {
      y: -50,
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      gsap.to(".newsletter-form", {
        scale: 0.95,
        opacity: 0.8,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
      });
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
      }, 2000);
    }
  };

  const socialLinks = [
    { icon: "yt.svg", url: "https://youtube.com", label: "YouTube" },
    { icon: "insta.svg", url: "https://instagram.com", label: "Instagram" },
    { icon: "tiktok.svg", url: "https://tiktok.com", label: "TikTok" },
  ];

  const footerLinks = [
    {
      title: "SPYLT Flavors",
      links: [],
    },
    {
      title: "Quick Links",
      links: ["Chug Club", "Student Marketing", "Dairy Dealers"],
    },
    {
      title: "Company",
      links: ["Company", "Contacts", "Tasty Talk"],
    },
  ];

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10 footer-content">
          <h1 className="general-title text-center text-milk py-5">
            #CHUGRESPONSIBLY
          </h1>
        </div>

        <div className="footer-drink relative">
          {isMobile ? (
            <img
              src="/images/footer-drink.png"
              className="absolute top-0 object-contain"
              alt="Footer Product"
            />
          ) : (
            <video
              src="/videos/splash.mp4"
              autoPlay
              playsInline
              muted
              loop
              className="absolute top-0 object-contain mix-blend-lighten"
            />
          )}
        </div>

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5 footer-content">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label={social.label}
            >
              <img src={`./images/${social.icon}`} alt={social.label} className="md:w-8 w-6" />
            </a>
          ))}
        </div>

        <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium footer-content">
          <div className="flex items-center md:gap-16 gap-8 flex-wrap">
            {footerLinks.map((section, index) => (
              <div key={index}>
                <p className="font-bold mb-3 text-light-brown">{section.title}</p>
                {section.links.map((link, linkIndex) => (
                  <p
                    key={linkIndex}
                    className="cursor-pointer hover:text-light-brown transition-colors duration-300 mb-2"
                  >
                    {link}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="md:max-w-lg footer-content">
            <p className="mb-5">
              Get Exclusive Early Access and Stay Informed About Product
              Updates, Events, and More!
            </p>
            <form
              onSubmit={handleSubmit}
              className="newsletter-form flex justify-between items-center border-b border-[#D9D9D9] py-5 md:mt-10"
            >
              <input
                type="email"
                placeholder={isSubmitted ? "Thanks for subscribing!" : "Enter your email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full placeholder:font-sans placeholder:text-[#999999] disabled:opacity-50"
                disabled={isSubmitted}
                required
              />
              <button
                type="submit"
                className="flex-shrink-0 ml-4 hover:scale-110 transition-transform duration-300"
                disabled={isSubmitted}
              >
                <img src="/images/arrow.svg" alt="Submit" className="w-8 h-8" />
              </button>
            </form>
          </div>
        </div>

        <div className="copyright-box">
          <p>Copyright © 2025 Spylt - All Rights Reserved</p>
          <div className="flex items-center gap-7">
            <p className="cursor-pointer hover:text-light-brown transition-colors duration-300">
              Privacy Policy
            </p>
            <p className="cursor-pointer hover:text-light-brown transition-colors duration-300">
              Terms of Service
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;

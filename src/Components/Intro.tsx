import { useEffect, useRef } from "react";
import gsap from "gsap";

const Intro = ({ onEnter }: { onEnter: () => void }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    /* ===============================
       BUTTON ANIMATION
    =============================== */
    if (buttonRef.current) {
      // Pop-in on load
      gsap.fromTo(
        buttonRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: "elastic.out(1, 0.4)" }
      );

      // Hover animation
      const hoverIn = () => {
        gsap.to(buttonRef.current, {
          scale: 1.1,
          boxShadow: "0 0 30px rgba(255,255,255,0.6)",
          duration: 0.3,
        });
      };

      const hoverOut = () => {
        gsap.to(buttonRef.current, {
          scale: 1,
          boxShadow: "0 0 0 rgba(0,0,0,0)",
          duration: 0.3,
        });
      };

      buttonRef.current.addEventListener("mouseenter", hoverIn);
      buttonRef.current.addEventListener("mouseleave", hoverOut);

      return () => {
        buttonRef.current?.removeEventListener("mouseenter", hoverIn);
        buttonRef.current?.removeEventListener("mouseleave", hoverOut);
      };
    }
  }, []);

  useEffect(() => {
    /* ===============================
       MOUSE TRAIL ANIMATION
    =============================== */
    const flair = gsap.utils.toArray<HTMLImageElement>(".flair");
    if (flair.length === 0) return;

    let gap = 100;
    let index = 0;
    let wrapper = gsap.utils.wrap(0, flair.length);

    let mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let lastMousePos = { ...mousePos };

    const playAnimation = (shape: HTMLImageElement) => {
      gsap
        .timeline()
        .from(shape, { opacity: 0, scale: 0, ease: "elastic.out(1,0.3)" })
        .to(shape, { rotation: "random([-360,360])" }, "<")
        .to(shape, { y: "120vh", duration: 1, ease: "back.in(.4)" }, 0);
    };

    const animateImage = () => {
      const img = flair[wrapper(index)];
      gsap.killTweensOf(img);
      gsap.set(img, { clearProps: "all" });

      gsap.set(img, {
        opacity: 1,
        left: mousePos.x,
        top: mousePos.y,
        xPercent: -50,
        yPercent: -50,
      });

      playAnimation(img);
      index++;
    };

    const ImageTrail = () => {
      const travelDistance = Math.hypot(
        lastMousePos.x - mousePos.x,
        lastMousePos.y - mousePos.y
      );

      if (travelDistance > gap / 2) {
        animateImage();
        lastMousePos = { ...mousePos };
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    gsap.ticker.add(ImageTrail);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      gsap.ticker.remove(ImageTrail);
    };
  }, []);

  // Button click
  const handleClick = () => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      scale: 0.9,
      duration: 0.15,
      onComplete: onEnter,
    });
  };

  return (
    <div className="intro">
      <button ref={buttonRef} className="enter-btn" onClick={handleClick}>
        Click Me To See Job Openings
      </button>

      {/* Flair images */}
      {[...Array(18)].map((_, i) => (
        <img
          key={i}
          className="flair"
          src={`https://assets.codepen.io/16327/Revised+Flair-${i % 9}.png`}
          alt=""
        />
      ))}
    </div>
  );
};

export default Intro;

import { Bookmark } from "lucide-react";
import { useRef, useEffect } from "react";
import gsap from "gsap";

const Card = (props: {
  brandLogo: string;
  companyName: string;
  postdate: string;
  post: string;
  tag1: string;
  tag2: string;
  pay: string;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Hover animation using GSAP
  useEffect(() => {
    if (!cardRef.current) return;

    const cardEl = cardRef.current;

    const hoverIn = () => {
      gsap.to(cardEl, {
        scale: 1.03,
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        duration: 0.3,
        ease: "power3.out",
      });
    };

    const hoverOut = () => {
      gsap.to(cardEl, {
        scale: 1,
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        duration: 0.3,
        ease: "power3.out",
      });
    };

    cardEl.addEventListener("mouseenter", hoverIn);
    cardEl.addEventListener("mouseleave", hoverOut);

    return () => {
      cardEl.removeEventListener("mouseenter", hoverIn);
      cardEl.removeEventListener("mouseleave", hoverOut);
    };
  }, []);

  return (
    <div ref={cardRef} className="card">
      <div>
        <div className="top">
          <img src={props.brandLogo} alt="" />
          <button>
            save <Bookmark size={12} />
          </button>
        </div>

        <div className="center">
          <h3>
            {props.companyName} <span>{props.postdate}</span>
          </h3>
          <h2>{props.post}</h2>
          <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>{props.pay}</h3>
          <p>Karachi, Pakistan</p>
        </div>

        <button>Apply Now</button>
      </div>
    </div>
  );
};

export default Card;

import { Heart } from "lucide-react";

const FloatingHearts = () => {
  const hearts = [
    { size: 24, left: "5%", top: "15%", delay: "0s", opacity: 0.3 },
    { size: 18, left: "15%", top: "70%", delay: "1s", opacity: 0.25 },
    { size: 28, left: "85%", top: "20%", delay: "2s", opacity: 0.35 },
    { size: 20, left: "90%", top: "65%", delay: "0.5s", opacity: 0.2 },
    { size: 16, left: "75%", top: "80%", delay: "1.5s", opacity: 0.25 },
    { size: 22, left: "10%", top: "40%", delay: "2.5s", opacity: 0.3 },
    { size: 14, left: "50%", top: "85%", delay: "3s", opacity: 0.2 },
    { size: 26, left: "30%", top: "10%", delay: "1.2s", opacity: 0.25 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart, index) => (
        <Heart
          key={index}
          size={heart.size}
          className="absolute text-primary heart-float fill-primary/30"
          style={{
            left: heart.left,
            top: heart.top,
            animationDelay: heart.delay,
            opacity: heart.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingHearts;

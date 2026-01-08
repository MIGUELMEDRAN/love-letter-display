import { Heart } from "lucide-react";

const FloatingElements = () => {
  // Hearts configuration
  const hearts = [
    { size: 20, left: "5%", delay: 0, duration: 8 },
    { size: 16, left: "15%", delay: 2, duration: 10 },
    { size: 24, left: "25%", delay: 4, duration: 9 },
    { size: 18, left: "35%", delay: 1, duration: 11 },
    { size: 22, left: "55%", delay: 3, duration: 8 },
    { size: 14, left: "65%", delay: 5, duration: 12 },
    { size: 20, left: "75%", delay: 2, duration: 9 },
    { size: 16, left: "85%", delay: 4, duration: 10 },
    { size: 18, left: "95%", delay: 0, duration: 11 },
  ];

  // Petals configuration
  const petals = [
    { left: "10%", delay: 0, duration: 15 },
    { left: "20%", delay: 3, duration: 18 },
    { left: "40%", delay: 6, duration: 14 },
    { left: "60%", delay: 2, duration: 16 },
    { left: "80%", delay: 5, duration: 17 },
    { left: "90%", delay: 1, duration: 15 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating hearts */}
      {hearts.map((heart, index) => (
        <Heart
          key={`heart-${index}`}
          className="absolute text-primary/20 fill-primary/10 animate-float"
          style={{
            width: heart.size,
            height: heart.size,
            left: heart.left,
            top: `${20 + (index * 10) % 60}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        />
      ))}

      {/* Floating petals */}
      {petals.map((petal, index) => (
        <div
          key={`petal-${index}`}
          className="absolute animate-petal"
          style={{
            left: petal.left,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          <svg
            width="20"
            height="24"
            viewBox="0 0 20 24"
            className="text-primary/30"
          >
            <ellipse
              cx="10"
              cy="12"
              rx="8"
              ry="10"
              fill="currentColor"
              transform="rotate(-15 10 12)"
            />
          </svg>
        </div>
      ))}

      {/* Subtle gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-rose-soft/20 rounded-full blur-3xl" />
    </div>
  );
};

export default FloatingElements;

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Lock } from "lucide-react";

interface LockScreenProps {
  onUnlock: () => void;
}

const LockScreen = ({ onUnlock }: LockScreenProps) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const CORRECT_PASSWORD = "08/03/2023";

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      
      const trimmedPassword = password.trim();
      
      if (trimmedPassword === CORRECT_PASSWORD) {
        setSuccess(true);
        setError(false);
        setTimeout(() => {
          onUnlock();
        }, 1500);
      } else {
        setError(true);
        setTimeout(() => setError(false), 600);
      }
    },
    [password, onUnlock]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numbers and /
    if (/^[\d/]*$/.test(value) && value.length <= 10) {
      setPassword(value);
    }
  };

  return (
    <AnimatePresence>
      {!success ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center lock-gradient"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Floating hearts background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <Heart
                key={i}
                className="absolute text-primary-foreground/20 fill-primary-foreground/10 animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${20 + Math.random() * 30}px`,
                  height: `${20 + Math.random() * 30}px`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 5}s`,
                }}
              />
            ))}
          </div>

          {/* Blur overlay */}
          <div className="absolute inset-0 backdrop-blur-sm" />

          {/* Lock card */}
          <motion.div
            className="relative z-10 w-[90%] max-w-md p-8 md:p-10 rounded-2xl bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Lock icon */}
            <motion.div
              className="flex justify-center mb-6"
              animate={{ rotate: error ? [0, -10, 10, -10, 10, 0] : 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Lock className="w-10 h-10 text-primary-foreground" />
              </div>
            </motion.div>

            {/* Title */}
            <h1 className="font-playfair text-2xl md:text-3xl text-primary-foreground text-center mb-2">
              Ingresa nuestra fecha especial 💖
            </h1>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-8">
              <motion.div
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <input
                  type="text"
                  value={password}
                  onChange={handleInputChange}
                  placeholder="DD/MM/AAAA"
                  className={`w-full px-6 py-4 text-xl text-center font-poppins rounded-xl bg-primary-foreground/20 border-2 ${
                    error
                      ? "border-red-400 text-red-200"
                      : "border-primary-foreground/30 text-primary-foreground"
                  } placeholder-primary-foreground/50 focus:outline-none focus:border-primary-foreground/60 transition-colors`}
                  autoFocus
                />
              </motion.div>

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center mt-4 text-red-200 font-poppins"
                  >
                    Esa no es nuestra fecha, intenta de nuevo 🥺
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <motion.button
                type="submit"
                className="w-full mt-6 py-4 rounded-xl bg-primary-foreground text-primary font-poppins font-medium text-lg hover:bg-primary-foreground/90 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Entrar ❤️
              </motion.button>
            </form>

            {/* Hint */}
            <p className="text-center mt-6 text-primary-foreground/60 text-sm font-poppins">
              Pista: El día que comenzó todo...
            </p>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center lock-gradient"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: 2 }}
            >
              <Heart className="w-24 h-24 mx-auto text-primary-foreground fill-primary-foreground/50 mb-6" />
            </motion.div>
            <h2 className="font-playfair text-3xl md:text-4xl text-primary-foreground">
              Bienvenida mi amor 🤍
            </h2>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LockScreen;

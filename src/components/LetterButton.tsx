import { motion } from "framer-motion";

interface LetterButtonProps {
  onClick: () => void;
}

const LetterButton = ({ onClick }: LetterButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed top-4 right-4 z-40 px-5 py-2.5 bg-primary text-primary-foreground font-playfair font-medium text-base rounded-full floating-button hover:bg-wine-light transition-all duration-300"
    >
      Carta 💌
    </motion.button>
  );
};

export default LetterButton;

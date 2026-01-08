interface LetterButtonProps {
  onClick: () => void;
}

const LetterButton = ({ onClick }: LetterButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 right-4 z-40 px-5 py-2.5 bg-primary text-primary-foreground font-playfair font-medium text-base rounded-full floating-button hover:bg-primary/90 transition-all duration-300"
    >
      Carta 💌
    </button>
  );
};

export default LetterButton;

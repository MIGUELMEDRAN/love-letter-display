import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import LockScreen from "@/components/LockScreen";
import MusicPlayer from "@/components/MusicPlayer";
import LoveCounter from "@/components/LoveCounter";
import FloatingElements from "@/components/FloatingElements";
import PhotoCarousel from "@/components/PhotoCarousel";
import VideoGallery from "@/components/VideoGallery";
import LoveLetterModal from "@/components/LoveLetterModal";
import LetterButton from "@/components/LetterButton";

const Index = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Lock Screen */}
      <AnimatePresence>
        {!isUnlocked && <LockScreen onUnlock={() => setIsUnlocked(true)} />}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="min-h-screen romantic-gradient relative overflow-hidden"
          >
            <FloatingElements />
            
            {/* Music Player */}
            <MusicPlayer autoPlay />

            {/* Letter Button */}
            <LetterButton onClick={() => setIsModalOpen(true)} />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
              <div className="max-w-3xl mx-auto text-center z-10">
                {/* Decorative hearts */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center gap-3 mb-6"
                >
                  <Heart className="w-6 h-6 text-primary fill-primary/30 animate-pulse-soft" />
                  <Heart className="w-8 h-8 text-primary fill-primary/40" />
                  <Heart
                    className="w-6 h-6 text-primary fill-primary/30 animate-pulse-soft"
                    style={{ animationDelay: "0.5s" }}
                  />
                </motion.div>

                {/* Main title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="font-playfair text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 leading-tight"
                >
                  2 años y 10 meses contigo{" "}
                  <span className="text-primary">❤️</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="font-poppins text-lg md:text-xl text-muted-foreground mb-12 max-w-xl mx-auto"
                >
                  Gracias por ser mi persona favorita
                </motion.p>

                {/* Love Counter */}
                <LoveCounter />

                {/* CTA Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsModalOpen(true)}
                  className="mt-12 inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-poppins font-medium text-lg rounded-full floating-button hover:bg-wine-light transition-all duration-300"
                >
                  <span>Leer mi carta para ti</span>
                  <Sparkles className="w-5 h-5" />
                </motion.button>

                {/* Scroll indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: [0, 10, 0] }}
                  transition={{
                    delay: 1.5,
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                  <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center pt-2">
                    <div className="w-1.5 h-3 bg-primary/50 rounded-full" />
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Photo Carousel Section */}
            <PhotoCarousel />

            {/* Video Gallery Section */}
            <VideoGallery />

            {/* Quote Section */}
            <section className="py-20 px-4 text-center">
              <motion.blockquote
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="max-w-2xl mx-auto"
              >
                <p className="font-playfair text-2xl md:text-3xl text-foreground italic leading-relaxed">
                  "Quédate conmigo, mírame solo a mí, acompáñame en mis
                  momentos..."
                </p>
                <footer className="mt-6">
                  <Heart className="w-8 h-8 mx-auto text-primary fill-primary/50" />
                </footer>
              </motion.blockquote>
            </section>

            {/* Footer */}
            <footer className="py-8 text-center border-t border-border/50">
              <p className="font-poppins text-muted-foreground text-sm">
                Hecho con todo mi amor para ti 🤍
              </p>
              <p className="font-playfair text-primary mt-2">
                08/03/2023 - Siempre
              </p>
            </footer>

            {/* Love Letter Modal */}
            <LoveLetterModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PhotoLightbox from "./PhotoLightbox";

const TOTAL_PHOTOS = 58;

// Generate photo URLs
const photos = Array.from(
  { length: TOTAL_PHOTOS },
  (_, i) => `/assets/fotos/foto${i + 1}.jpg`
);

const PhotoCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    slidesToScroll: 1,
  });

  const [thumbsRef, thumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
      setSelectedIndex(index);
    },
    [emblaApi]
  );

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  // Update selected index on scroll
  emblaApi?.on("select", () => {
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    if (thumbsApi) thumbsApi.scrollTo(index);
  });

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="font-playfair text-3xl md:text-4xl text-center text-foreground mb-10"
        >
          Nuestros Recuerdos <span className="text-primary">📸</span>
        </motion.h2>

        {/* Main carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className="flex-none w-full md:w-[80%] lg:w-[60%] px-2"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden card-romantic cursor-pointer"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={photo}
                      alt={`Recuerdo ${index + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Placeholder if image doesn't exist
                        e.currentTarget.src = `https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&h=600&fit=crop&q=80`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                      <span className="text-white font-poppins text-sm">
                        Click para ampliar
                      </span>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-card/90 border border-border shadow-lg hover:bg-card transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-card/90 border border-border shadow-lg hover:bg-card transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-1.5 mt-6 flex-wrap max-w-md mx-auto">
          {photos.slice(0, 20).map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                selectedIndex === index
                  ? "bg-primary w-4"
                  : "bg-primary/30 hover:bg-primary/50"
              }`}
            />
          ))}
          {photos.length > 20 && (
            <span className="text-muted-foreground text-xs ml-2">
              +{photos.length - 20} más
            </span>
          )}
        </div>

        {/* Thumbnails */}
        <div className="mt-6 overflow-hidden" ref={thumbsRef}>
          <div className="flex gap-2">
            {photos.map((photo, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`flex-none w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  selectedIndex === index
                    ? "border-primary scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={photo}
                  alt={`Miniatura ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=100&h=100&fit=crop&q=60`;
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <PhotoLightbox
        photos={photos}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </motion.section>
  );
};

export default PhotoCarousel;

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface LoveLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoveLetterModal = ({ isOpen, onClose }: LoveLetterModalProps) => {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, handleEscape]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(60, 30, 30, 0.7)" }}
          onClick={onClose}
        >
          {/* Backdrop blur */}
          <div className="absolute inset-0 backdrop-blur-md" />

          {/* Paper modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: 10, rotateY: -5 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ 
              duration: 0.5, 
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            className="relative w-[90%] md:w-[60%] max-w-3xl h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Paper container */}
            <div className="relative h-full paper-texture letter-shadow rounded-lg overflow-hidden border border-paper-border">
              {/* Decorative border */}
              <div className="absolute inset-3 border border-gold-soft/40 rounded pointer-events-none" />
              
              {/* Top decorative ribbon */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-paper hover:bg-rose-soft/50 transition-colors border border-paper-border/50"
                aria-label="Cerrar carta"
              >
                <X className="w-5 h-5 text-foreground/70" />
              </button>

              {/* Scrollable content */}
              <div className="h-full overflow-y-auto romantic-scroll px-6 py-8 md:px-12 md:py-10">
                <div className="max-w-[700px] mx-auto">
                  {/* Title */}
                  <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl text-foreground text-center mb-8 font-semibold tracking-wide">
                    Carta de amor — 2 años y 10 meses
                  </h2>

                  {/* Letter body */}
                  <div className="text-letter-body text-foreground text-base md:text-lg space-y-5 leading-relaxed">
                    <p className="italic text-xl md:text-2xl text-primary font-playfair font-medium">
                      Amor,
                    </p>

                    <p>
                      Siempre te digo muchas cosas, pero hoy quiero escribirte con calma, con el corazón en la mano, porque ya son 2 años y 10 meses desde que empezó esta historia tan bonita entre nosotros.
                    </p>

                    <p>
                      Hemos vivido muchísimas cosas, mi vida… y aunque a veces la distancia y otras situaciones nos hagan sentir lejos o nos hagan olvidar lo valioso que es lo que tenemos, quiero que sepas que yo jamás he dejado de sentirte cerca.
                    </p>

                    <p>
                      Todavía recuerdo como si fuera ayer ese día… hace 2 años y 10 meses, cuando todo comenzó en esa veterinaria, aproximadamente a las 7:10 p.m., estando los dos junticos… y fue ahí donde te pedí que fueras mi novia. Tal vez no fue lo más romántico del mundo (jajaja), pero para mí fue uno de los momentos más lindos, porque en ese instante sentí que mi vida se estaba acomodando a tu lado. Creo que ninguno de los dos imaginó durar tanto… y aquí estamos, amándonos más de lo que pensábamos.
                    </p>

                    <p>
                      Recuerdo esos días en los que te acompañaba a pie hasta la veterinaria, caminando uno al lado del otro con ese calor, con el paraguas, y yo te dejaba allá y me daba risa porque era tan simple… pero tan nuestro.
                    </p>

                    <p>
                      Recuerdo cuando nos quedábamos viendo películas… esas veces que nos poníamos a ver una serie en Netflix, los dos juntos, como si el mundo se detuviera y solo existiéramos tú y yo.
                    </p>

                    <p>
                      Recuerdo los carnavales, las salidas en la noche, esos días en los que nos arrebatábamos de la rutina y terminábamos comiendo en cualquier puesto… y ese cóctel de camarón (jajaja). Son cosas pequeñas, pero para mí son tesoros, porque cada recuerdo contigo tiene algo que me llena.
                    </p>

                    <p>
                      Y sí, amor… también sé que no todo ha sido perfecto. A veces pasamos por momentos difíciles, y muchas veces no somos honestos con nosotros mismos: decimos estar bien cuando no lo estamos, por miedo a preocupar al otro. A veces callamos, dejamos que las cosas pasen, y sin querer terminamos fallando. A veces hacemos o decimos cosas que dañan la relación y lastiman a la persona que nos dio su amor y su confianza.
                    </p>

                    <p>
                      A lo largo de este tiempo me ha costado cambiar muchas cosas… y a ti también. Hemos luchado con nuestras propias batallas internas, pero aun así seguimos aquí, y eso para mí tiene un valor inmenso.
                    </p>

                    <p>
                      Yo quiero que sepas que yo seguiré siendo ese hombre del que te enamoraste: el que te apoya, el que no te abandona, el que te quiere incluso con tus defectos, el que está contigo estés bien o estés mal, el que te da su hombro cuando lo necesitas, el que quiere ser tu refugio siempre.
                    </p>

                    <p>
                      Déjame seguir siendo esa persona… déjame cambiar tus lágrimas por sonrisas, tus tristezas por abrazos, y tus noches pesadas por paz.
                    </p>

                    <p>
                      Y si te pido algo, amor… es solo esto:
                    </p>

                    <p className="text-primary font-playfair font-semibold text-xl md:text-2xl text-center py-4">
                      no me lastimes.
                    </p>

                    <p>
                      No con acciones ni con palabras que puedan herirme. Yo no soy el mejor hombre del mundo, pero si cometo un error lo voy a enmendar. Si me equivoco, lo voy a arreglar. Solo te pido que tengas confianza en mí, porque yo quiero darte la mejor versión de mí… esa que está para ti de manera incondicional.
                    </p>

                    <p>
                      Te amo, mi amor. No dañes mi corazón… ya he sufrido y llorado mucho.
                    </p>

                    <p>
                      Quédate conmigo, mírame solo a mí, acompáñame en mis momentos, sé parte de cada paso que doy y de cada meta que cumplo. Quiero que estés en todos esos planes que te he contado… y en los que todavía nos faltan por vivir.
                    </p>

                    <p className="text-xl md:text-2xl font-playfair font-medium text-primary mt-8">
                      Te amo muchísimo, mi blanquita hermosa. 🤍
                    </p>

                    {/* Date */}
                    <p className="text-right text-muted-foreground font-medium mt-10 italic font-playfair text-lg">
                      08/03/2023
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoveLetterModal;

import { useState } from "react";
import { Heart, Calendar, MapPin, Sparkles } from "lucide-react";
import LoveLetterModal from "@/components/LoveLetterModal";
import LetterButton from "@/components/LetterButton";
import FloatingHearts from "@/components/FloatingHearts";

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <FloatingHearts />
      
      {/* Floating Letter Button */}
      <LetterButton onClick={() => setIsModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl mx-auto text-center z-10">
          {/* Decorative hearts */}
          <div className="flex justify-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-primary fill-primary/30 animate-pulse" />
            <Heart className="w-8 h-8 text-primary fill-primary/40" />
            <Heart className="w-6 h-6 text-primary fill-primary/30 animate-pulse" style={{ animationDelay: "0.5s" }} />
          </div>

          {/* Main title */}
          <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
            Nuestra Historia
            <span className="block text-primary mt-2">de Amor</span>
          </h1>

          {/* Subtitle */}
          <p className="font-lora text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
            2 años y 10 meses de risas, aventuras, y un amor que crece cada día más fuerte
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12">
            <div className="flex items-center gap-2 text-foreground/80">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="font-lora">08/03/2023</span>
            </div>
            <div className="flex items-center gap-2 text-foreground/80">
              <Heart className="w-5 h-5 text-primary fill-primary/50" />
              <span className="font-lora">2 años y 10 meses</span>
            </div>
            <div className="flex items-center gap-2 text-foreground/80">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-lora">La veterinaria</span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-playfair font-medium text-lg rounded-full floating-button hover:bg-primary/90 transition-all duration-300"
          >
            <span>Leer mi carta para ti</span>
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          </button>
        </div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Memories Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-foreground mb-12">
            Nuestros Momentos <span className="text-primary">Favoritos</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Caminatas juntos",
                description: "Esos días acompañándote hasta la veterinaria, con el calor y el paraguas...",
                icon: "🚶‍♂️"
              },
              {
                title: "Películas y Netflix",
                description: "Como si el mundo se detuviera y solo existiéramos tú y yo.",
                icon: "🎬"
              },
              {
                title: "Los carnavales",
                description: "Las salidas nocturnas, la comida callejera y ese cóctel de camarón.",
                icon: "🎉"
              },
              {
                title: "7:10 PM",
                description: "El momento exacto donde te pedí que fueras mi novia, en la veterinaria.",
                icon: "💕"
              }
            ].map((memory, index) => (
              <div
                key={index}
                className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-3xl mb-4 block">{memory.icon}</span>
                <h3 className="font-playfair text-xl text-foreground mb-2">{memory.title}</h3>
                <p className="font-lora text-muted-foreground leading-relaxed">{memory.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer quote */}
      <section className="py-16 px-4 text-center">
        <blockquote className="max-w-2xl mx-auto">
          <p className="font-playfair text-2xl md:text-3xl text-foreground italic leading-relaxed">
            "Te amo muchísimo, mi blanquita hermosa"
          </p>
          <footer className="mt-4 text-primary font-lora">🤍</footer>
        </blockquote>
      </section>

      {/* Modal */}
      <LoveLetterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Index;

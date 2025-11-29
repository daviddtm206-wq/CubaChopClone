import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight, Star, Sparkles } from "lucide-react";

interface Testimonial {
  name: string;
  business: string;
  content: string;
  rating: number;
  initials: string;
}

// todo: remove mock functionality
const testimonials: Testimonial[] = [
  {
    name: "Roberto Fernández",
    business: "Beto Online Shop Cuba",
    content: "BizneCubano me parece una excelente plataforma para el emprendedor cubano. Es fácil de usar, podemos mostrar cualquier producto y carga muy rápido. Se diferencia por mucho de otras plataformas del mercado.",
    rating: 5,
    initials: "BF",
  },
  {
    name: "María González",
    business: "Roblis Digital",
    content: "¡El mejor aliado para emprendedores digitales en Cuba! Servicios completos, atención personalizada y compromiso real con el crecimiento de sus clientes. CubaChop es la elección definitiva.",
    rating: 5,
    initials: "MG",
  },
  {
    name: "Ana Pérez",
    business: "Animas - Joyería Holística",
    content: "CubaChop ha sido esencial para optimizar mis ventas y la presencia online de mis accesorios. Permite crear catálogos profesionales y facilita la conexión con los clientes. 100% recomendados.",
    rating: 5,
    initials: "AP",
  },
  {
    name: "Carlos Martínez",
    business: "SportsMax Cuba",
    content: "Me ha ayudado a automatizar el trabajo, ahora la mayor parte de la información está en la página y puedo ganar tiempo. El soporte técnico siempre pendiente de responder y ayudar.",
    rating: 5,
    initials: "CM",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + 1 >= testimonials.length - visibleCount + 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? testimonials.length - visibleCount : prev - 1
    );
  };

  return (
    <section id="testimonios" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Lo Que Opinan Nuestros Clientes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Emprendedores cubanos que ya confían en CubaChop para hacer crecer sus negocios.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-300 gap-6"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleCount + 2)}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <Card 
                  key={index} 
                  className="flex-shrink-0 w-full md:w-[calc(33.333%-1rem)] p-6 border-0 bg-card"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    "{testimonial.content}"
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={prevSlide}
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={nextSlide}
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="text-center mt-8">
            <Link href="/reviews" data-testid="link-view-more-reviews">
              <Button variant="outline" className="gap-2" data-testid="button-view-more-reviews">
                <Sparkles className="w-4 h-4" />
                Ver más reseñas
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

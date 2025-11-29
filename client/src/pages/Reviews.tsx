import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Star, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Review {
  name: string;
  business: string;
  avatar?: string;
  content: string;
  highlight: string;
  rating: number;
  initials: string;
}

const reviews: Review[] = [
  {
    name: "Roberto Fernández",
    business: "Beto Online Shop Cuba",
    content: "CubaChop me parece una excelente plataforma para el emprendedor cubano. Lo mejor que tiene es que es fácil de usar, podemos mostrar y comerciar cualquier producto, y carga rápido. Se diferencia por mucho de otras plataformas del mercado.",
    highlight: "Es que es fácil de usar y carga rápido",
    rating: 5,
    initials: "RF",
  },
  {
    name: "María González",
    business: "Roblis",
    content: "El mejor aliado para emprendedores digitales en Cuba! No pienso discutirlo con nadie!! CubaChop no es solo un negocio, es el espacio ideal donde los emprendimientos digitales encuentran apoyo, calidad y un equipo que cree en ellos.\n\nDesde el primer momento, supe que estaba en el lugar correcto: Llegué con ideas ambiciosas y un plan lleno de sueños. No solo los cumplieron, los superaron con creces!\n\nLo que los destaca respecto a la competencia:\n- Servicios completos y de primera calidad\n- Atención personalizada con asesoría que entiende las necesidades\n- Compromiso real con el crecimiento de sus clientes\n- Retroalimentación de los cambios e impacto en cada negocio",
    highlight: "CubaChop es la elección definitiva!",
    rating: 5,
    initials: "MG",
  },
  {
    name: "Ana Pérez",
    business: "Animas - Joyería Holística",
    content: "CubaChop ha sido esencial para optimizar mis ventas y la presencia online de mis accesorios.\n\nEsta plataforma permite a los emprendedores:\n- Crear catálogos profesionales\n- Facilitar la conexión con los clientes\n- Aumentar la visibilidad de nuestras marcas\n- Además, su atención al cliente es excepcional.\n\n100% recomendados",
    highlight: "CubaChop aumenta la visibilidad de nuestras marcas",
    rating: 5,
    initials: "AP",
  },
  {
    name: "Carlos Martínez",
    business: "SportsMax",
    content: "Si quieres que tu emprendimiento llegue a otro nivel necesitas CubaChop.\n\nEn lo personal me ha ayudado a automatizar el trabajo, ahora la mayor parte de la información está en la página y puedo ganar tiempo: Fotos, detalles del artículo, método de pago y entrega. Sumamente sencillo.\n\nEl programador siempre pendiente de responder y ayudar con nuestras inquietudes en tiempo récord y creando herramientas que nos hacen más fácil la interacción con la página.\n\nSi eres emprendedor, recomiendo 100% CubaChop!!!",
    highlight: "CubaChop me ha ayudado a automatizar el negocio",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Laura Sánchez",
    business: "Abalorios la Mulata",
    content: "CubaChop es la solución perfecta!\n\nSe adapta a las necesidades específicas del mercado cubano. Es bien económica y te ofrece funcionalidades esenciales como:\n- Gestión de productos y pedidos\n- Gestión de tus precios envíos a domicilio\n\nCubaChop es el sueño de cualquier emprendedor. Pruébala hoy mismo y descubre por qué es la plataforma líder en Cuba! 100% recomendable.",
    highlight: "Descubre por qué es la plataforma de e-commerce líder en Cuba!",
    rating: 5,
    initials: "LS",
  },
  {
    name: "Pedro Hernández",
    business: "Literal",
    content: "CubaChop es la plataforma de ecommerce perfecta para los emprendedores cubanos.\n\n- Fácil de usar\n- Versátil\n- Ligero\n- Hecho justo a la medida de nuestras necesidades\n- Capaz de aumentar tus ventas\n- Y ahorrar tu tiempo.\n\nMi experiencia como cliente ha sido espectacular!!",
    highlight: "Hecho justo a la medida de nuestras necesidades",
    rating: 5,
    initials: "PH",
  },
];

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="p-6 border-0 bg-card h-full" data-testid={`card-review-${review.initials.toLowerCase()}`}>
      <div className="flex items-center gap-4 mb-4">
        <Avatar className="w-14 h-14">
          {review.avatar ? (
            <AvatarImage src={review.avatar} alt={review.name} />
          ) : (
            <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
              {review.initials}
            </AvatarFallback>
          )}
        </Avatar>
        <div>
          <h3 className="font-bold text-foreground">{review.name}</h3>
          <p className="text-sm text-muted-foreground">{review.business}</p>
        </div>
      </div>
      
      <div className="flex gap-1 mb-3">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>
      
      <p className="font-semibold text-primary mb-3">"{review.highlight}"</p>
      
      <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
        {review.content}
      </p>
    </Card>
  );
}

export default function Reviews() {
  const handleNavigation = (section: string) => {
    window.location.href = `/${section}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={handleNavigation} />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          
          <div className="text-center mb-16">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Lo Que Opinan Nuestros Clientes
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Descubre por qué cientos de emprendedores cubanos confían en CubaChop para hacer crecer sus negocios
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} review={review} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              ¿Quieres ser parte de nuestras historias de éxito?
            </p>
            <Link href="/register" data-testid="link-create-store">
              <Button size="lg" data-testid="button-create-store">
                Crear Mi Tienda Ahora
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

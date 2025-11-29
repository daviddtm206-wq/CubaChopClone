import { Card } from "@/components/ui/card";
import { Package, Download, Video } from "lucide-react";

interface ProductTypeCardProps {
  icon: typeof Package;
  title: string;
  description: string;
  gradient: string;
  examples: string[];
}

function ProductTypeCard({ icon: Icon, title, description, gradient, examples }: ProductTypeCardProps) {
  return (
    <Card className={`relative overflow-hidden p-8 border-0 ${gradient} text-white`}>
      <Icon className="w-12 h-12 mb-6 opacity-90" />
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-white/80 mb-4 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {examples.map((example, index) => (
          <span 
            key={index} 
            className="px-3 py-1 rounded-full bg-white/20 text-sm"
          >
            {example}
          </span>
        ))}
      </div>
    </Card>
  );
}

export default function ProductTypesSection() {
  const productTypes = [
    {
      icon: Package,
      title: "Productos Físicos",
      description: "Vende productos tangibles con entrega a domicilio en toda Cuba.",
      gradient: "bg-gradient-to-br from-primary to-orange-600",
      examples: ["Comida", "Ropa", "Electrónica", "Muebles"],
    },
    {
      icon: Download,
      title: "Productos Digitales",
      description: "Vende descargables y contenido digital sin límites de inventario.",
      gradient: "bg-gradient-to-br from-secondary to-teal-600",
      examples: ["eBooks", "Música", "Plantillas", "Cursos"],
    },
    {
      icon: Video,
      title: "Servicios Virtuales",
      description: "Ofrece servicios profesionales y consultorías de forma digital.",
      gradient: "bg-gradient-to-br from-violet-500 to-purple-600",
      examples: ["Reservas", "Asesorías", "Tutorías", "Diseño"],
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            ¡Puedes Crear Distintos Tipos de Producto!
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexibilidad total para vender lo que necesites, como lo necesites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productTypes.map((type, index) => (
            <ProductTypeCard key={index} {...type} />
          ))}
        </div>
      </div>
    </section>
  );
}

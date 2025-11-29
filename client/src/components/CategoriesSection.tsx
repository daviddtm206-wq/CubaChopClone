import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  UtensilsCrossed, 
  Pizza, 
  Truck, 
  Heart, 
  Palette, 
  Cake, 
  Gift, 
  Package, 
  Home, 
  Shirt, 
  Sparkles,
  ShoppingBag,
  Dumbbell,
  Phone,
  GraduationCap,
  Camera,
  Flower2,
  Baby,
  Laptop,
  Car,
  Gamepad2,
  ChevronRight
} from "lucide-react";

// todo: remove mock functionality
const categories = [
  { name: "Restaurantes", icon: UtensilsCrossed },
  { name: "Comida Rápida", icon: Pizza },
  { name: "A Domicilio", icon: Truck },
  { name: "Salud y Belleza", icon: Heart },
  { name: "Arte y Artesanías", icon: Palette },
  { name: "Dulcerías", icon: Cake },
  { name: "Regalos", icon: Gift },
  { name: "Combos", icon: Package },
  { name: "Hogar", icon: Home },
  { name: "Moda y Ropa", icon: Shirt },
  { name: "Cosméticos", icon: Sparkles },
  { name: "Alimentos", icon: ShoppingBag },
  { name: "Fitness", icon: Dumbbell },
  { name: "Telefonía", icon: Phone },
  { name: "Cursos Online", icon: GraduationCap },
  { name: "Fotografía", icon: Camera },
  { name: "Flores", icon: Flower2 },
  { name: "Bebés", icon: Baby },
  { name: "Computación", icon: Laptop },
  { name: "Automóviles", icon: Car },
  { name: "Juguetes", icon: Gamepad2 },
];

export default function CategoriesSection() {
  return (
    <section id="categorias" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Explora Tiendas por Categoría
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encuentra el tipo de tienda que mejor se adapte a tu negocio.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Badge
                key={index}
                variant="outline"
                className="px-4 py-2 text-sm cursor-pointer hover-elevate flex items-center gap-2"
                data-testid={`category-${category.name.toLowerCase().replace(/\s/g, '-')}`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </Badge>
            );
          })}
        </div>

        <div className="text-center">
          <Link href="/listado-de-tiendas" data-testid="link-store-list">
            <Button variant="outline" size="lg" data-testid="button-view-all-categories">
              Ver Listado Completo
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

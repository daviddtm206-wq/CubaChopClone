import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft, 
  Search, 
  Store, 
  ExternalLink,
  UtensilsCrossed,
  Sandwich,
  Bike,
  Sparkles,
  Palette,
  Cake,
  Gift,
  Package,
  Home,
  Shirt,
  Heart,
  ShoppingCart,
  Dumbbell,
  Brush,
  Watch,
  PawPrint,
  PartyPopper,
  Pizza,
  Smartphone,
  BookOpen,
  Flower2,
  Baby,
  Monitor,
  Car,
  Camera,
  Gamepad2,
  Megaphone,
  Wrench,
  Plug
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Category {
  name: string;
  slug: string;
  icon: typeof Store;
  storeCount: number;
}

const categories: Category[] = [
  { name: "Restaurantes y Cafeterías", slug: "restaurantes-y-cafeterias", icon: UtensilsCrossed, storeCount: 12 },
  { name: "Comida Rápida", slug: "comida-rapida", icon: Sandwich, storeCount: 8 },
  { name: "Comida a Domicilio", slug: "comida-a-domicilio", icon: Bike, storeCount: 15 },
  { name: "Salud y Belleza", slug: "salud-y-belleza", icon: Sparkles, storeCount: 10 },
  { name: "Arte y Artesanías", slug: "arte-y-artesanias", icon: Palette, storeCount: 6 },
  { name: "Dulcerías", slug: "dulcerias", icon: Cake, storeCount: 9 },
  { name: "Regalos", slug: "regalos", icon: Gift, storeCount: 7 },
  { name: "Paquetes y Combos", slug: "paquetes-y-combos", icon: Package, storeCount: 5 },
  { name: "Decoración y Hogar", slug: "decoracion-y-hogar", icon: Home, storeCount: 8 },
  { name: "Moda y Ropa", slug: "moda-y-ropa", icon: Shirt, storeCount: 14 },
  { name: "Cosméticos", slug: "cosmeticos", icon: Heart, storeCount: 11 },
  { name: "Tienda de Alimentos", slug: "tienda-de-alimentos", icon: ShoppingCart, storeCount: 13 },
  { name: "Moda Deportiva", slug: "moda-deportiva", icon: Dumbbell, storeCount: 4 },
  { name: "Aseo y Limpieza", slug: "aseo-y-limpieza", icon: Brush, storeCount: 3 },
  { name: "Joyería y Relojes", slug: "joyeria-y-relojes", icon: Watch, storeCount: 6 },
  { name: "Mascotas", slug: "comida-y-accesorios-de-mascotas", icon: PawPrint, storeCount: 4 },
  { name: "Eventos", slug: "eventos-presenciales-y-virtuales", icon: PartyPopper, storeCount: 3 },
  { name: "Pizzerías", slug: "pizzerias", icon: Pizza, storeCount: 7 },
  { name: "Telefonía y Accesorios", slug: "telefonia-y-accesorios", icon: Smartphone, storeCount: 9 },
  { name: "Cursos y Educación", slug: "cursos-y-educacion-enlinea", icon: BookOpen, storeCount: 5 },
  { name: "Fragancias y Perfumería", slug: "fragancias-y-perfumeria", icon: Flower2, storeCount: 8 },
  { name: "Gimnasios y Fitness", slug: "gimnasios-y-fitness", icon: Dumbbell, storeCount: 2 },
  { name: "Consultoría", slug: "consultoria-y-asesorias", icon: Monitor, storeCount: 4 },
  { name: "Impresión y Personalizados", slug: "impresion-y-personalizados", icon: Palette, storeCount: 3 },
  { name: "Flores y Plantas", slug: "flores-y-plantas", icon: Flower2, storeCount: 5 },
  { name: "Bebés y Niños", slug: "bebes-y-ninos", icon: Baby, storeCount: 6 },
  { name: "Computación", slug: "computacion-y-accesorios", icon: Monitor, storeCount: 7 },
  { name: "Piezas de Autos y Motos", slug: "piezas-de-automoviles-y-motos", icon: Car, storeCount: 4 },
  { name: "Fotografía y Video", slug: "fotografia-y-video", icon: Camera, storeCount: 3 },
  { name: "Juguetes", slug: "juguetes-y-diversion", icon: Gamepad2, storeCount: 4 },
  { name: "Publicidad y Marketing", slug: "publicidad-y-marketing", icon: Megaphone, storeCount: 2 },
  { name: "Ferreterías", slug: "ferreterias-y-construccion", icon: Wrench, storeCount: 5 },
  { name: "Electrodomésticos", slug: "equipos-electrodomesticos", icon: Plug, storeCount: 6 },
];

function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer group border-0 bg-card" data-testid={`card-category-${category.slug}`}>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {category.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {category.storeCount} tiendas
          </p>
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </Card>
  );
}

export default function StoreList() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNavigation = (section: string) => {
    window.location.href = `/${section}`;
  };

  const totalStores = categories.reduce((sum, cat) => sum + cat.storeCount, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={handleNavigation} />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Store className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Listado de Tiendas
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-2">
              Explora {totalStores}+ tiendas online cubanas organizadas por categoría
            </p>
          </div>
          
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar categoría..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-category"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCategories.map((category, index) => (
              <CategoryCard key={index} category={category} />
            ))}
          </div>
          
          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron categorías con ese nombre</p>
            </div>
          )}
          
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              ¿Quieres que tu tienda aparezca aquí?
            </p>
            <Link href="/register" data-testid="link-create-store">
              <Button size="lg" data-testid="button-create-store">
                Crear Mi Tienda
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

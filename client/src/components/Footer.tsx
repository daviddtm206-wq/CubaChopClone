import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube, SiWhatsapp } from "react-icons/si";

const footerLinks = {
  platform: [
    { label: "Crear Tienda", href: "/register" },
    { label: "Ser Gestor", href: "/register" },
    { label: "Programa Afiliados", href: "/register" },
    { label: "Precios", href: "/pricing" },
  ],
  categories: [
    { label: "Restaurantes", href: "/listado-de-tiendas" },
    { label: "Moda y Ropa", href: "/listado-de-tiendas" },
    { label: "Tecnología", href: "/listado-de-tiendas" },
    { label: "Ver Todas", href: "/listado-de-tiendas" },
  ],
  support: [
    { label: "Reseñas", href: "/reviews" },
    { label: "Contacto", href: "https://wa.me/5354494476", external: true },
    { label: "Términos de Uso", href: "#" },
    { label: "Privacidad", href: "#" },
  ],
};

const socialLinks = [
  { icon: SiFacebook, href: "https://facebook.com/cubachop", label: "Facebook" },
  { icon: SiInstagram, href: "https://instagram.com/cubachop.oficial", label: "Instagram" },
  { icon: SiYoutube, href: "https://www.youtube.com/@CubaChop", label: "YouTube" },
  { icon: SiWhatsapp, href: "https://wa.me/5354494476", label: "WhatsApp" },
];

export default function Footer() {
  const isExternal = (href: string) => href.startsWith('http') || href.startsWith('https');

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4" data-testid="link-footer-home">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">CubaChop</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              La plataforma de comercio electrónico líder para emprendedores cubanos. 
              Crea, gestiona y haz crecer tu negocio online.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                    aria-label={social.label}
                    data-testid={`link-social-${social.label.toLowerCase()}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Plataforma</h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Categorías</h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-cat-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Soporte</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  {isExternal(link.href) ? (
                    <a 
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-support-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link 
                      href={link.href} 
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-support-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} CubaChop. Todos los derechos reservados.</p>
            <p>Hecho con amor para emprendedores cubanos</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

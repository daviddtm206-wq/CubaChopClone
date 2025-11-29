import { Card } from "@/components/ui/card";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

const socialLinks = [
  {
    name: "Facebook",
    icon: SiFacebook,
    href: "https://facebook.com/cubachop",
    color: "bg-[#1877F2]",
    description: "Síguenos en Facebook",
  },
  {
    name: "Instagram",
    icon: SiInstagram,
    href: "https://instagram.com/cubachop.oficial",
    color: "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]",
    description: "Síguenos en Instagram",
  },
  {
    name: "YouTube",
    icon: SiYoutube,
    href: "https://www.youtube.com/@CubaChop",
    color: "bg-[#FF0000]",
    description: "Suscríbete en YouTube",
  },
];

export default function SocialMediaSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¡Estamos en Redes Sociales!
          </h2>
          <p className="text-lg text-muted-foreground">
            Síguenos para estar al tanto de las últimas novedades y consejos para emprendedores
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                data-testid={`link-social-${social.name.toLowerCase()}`}
              >
                <Card className="p-6 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4 min-w-[150px]" data-testid={`card-social-${social.name.toLowerCase()}`}>
                  <div className={`w-16 h-16 rounded-full ${social.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="font-semibold text-foreground">{social.name}</span>
                </Card>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Check } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Newsletter subscription:", email);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-secondary">
      <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-white" />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Suscríbete a Nuestro Newsletter
        </h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Entérate vía email de los secretos más codiciados sobre cómo emprender en Cuba de forma efectiva y rentable.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-white"
            required
            data-testid="input-newsletter-email"
          />
          <Button 
            type="submit" 
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90 font-semibold"
            disabled={isSubmitted}
            data-testid="button-newsletter-submit"
          >
            {isSubmitted ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                ¡Suscrito!
              </>
            ) : (
              "Suscribirme"
            )}
          </Button>
        </form>

        <p className="text-white/60 text-sm mt-4">
          No spam. Solo contenido de valor para emprendedores.
        </p>
      </div>
    </section>
  );
}

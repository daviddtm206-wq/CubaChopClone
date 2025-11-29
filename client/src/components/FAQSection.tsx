import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Puedo crear mi tienda siendo cubano?",
    answer: "¡Absolutamente! CubaChop está diseñado específicamente para comerciantes cubanos. Nuestros mecanismos de pago están adaptados al mercado cubano, permitiendo cobrar en CUP, USD y MLC.",
  },
  {
    question: "¿Qué productos puedo vender en mi tienda?",
    answer: "Puedes vender productos Tangibles (con entrega a domicilio), productos Digitales (descargables como eBooks, música, cursos) y Servicios virtuales (consultorías, reservas, asesorías).",
  },
  {
    question: "¿Pueden ayudarme con la instalación de mi tienda?",
    answer: "Nuestro equipo de soporte técnico siempre está dispuesto a ayudar. Si no tienes tiempo o experiencia, podemos guiarte paso a paso en todo el proceso de configuración de tu tienda.",
  },
  {
    question: "¿Cuánto cuesta tener una tienda en CubaChop?",
    answer: "Ofrecemos diferentes planes adaptados a cada tipo de negocio. Desde opciones gratuitas con funcionalidades básicas hasta planes profesionales con todas las herramientas avanzadas.",
  },
  {
    question: "¿Cómo funcionan los gestores de venta?",
    answer: "Los gestores son personas que promocionan y venden productos de tu tienda a cambio de una comisión. Tú defines el porcentaje de comisión y ellos se encargan de conseguir clientes.",
  },
  {
    question: "¿Puedo personalizar el diseño de mi tienda?",
    answer: "Sí, puedes personalizar el logo, colores corporativos, enlaces a redes sociales y más. Tu tienda reflejará la identidad única de tu marca.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-lg text-muted-foreground">
            Todo lo que necesitas saber sobre CubaChop
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card rounded-lg px-6 border-0"
              data-testid={`faq-item-${index}`}
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

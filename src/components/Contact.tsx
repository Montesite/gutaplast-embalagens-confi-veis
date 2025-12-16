import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Rua Serrana, 645, Cidade Líder",
    subcontent: "São Paulo - SP, 08285-010",
  },
  {
    icon: Phone,
    title: "Telefone",
    content: "Entre em contato via WhatsApp",
    link: "https://wa.me/5511999999999",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "contato@gutaplast.com.br",
    link: "mailto:contato@gutaplast.com.br",
  },
  {
    icon: Clock,
    title: "Horário de funcionamento",
    content: "Segunda a quinta: 07:30 às 17:30",
    subcontent: "Sexta: 07:30 às 16:30",
  },
];

const Contact = () => {
  return (
    <section id="contato" className="py-12 sm:py-16 md:py-24 lg:py-32 bg-background">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Entre em <span className="text-gradient">contato</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground px-2">
            Estamos prontos para atender você e desenvolver a melhor solução em ráfia para o seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {/* Contact Info */}
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 sm:gap-4 glass-card bg-card/80 backdrop-blur-sm p-4 sm:p-5 md:p-6 border border-border/50 hover:glass-glow transition-all duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/90 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">
                    {item.title}
                  </h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-primary hover:text-primary-dark transition-colors text-sm sm:text-base break-words"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm sm:text-base">{item.content}</p>
                  )}
                  {item.subcontent && (
                    <p className="text-muted-foreground text-xs sm:text-sm">{item.subcontent}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="flex items-start gap-3 sm:gap-4 glass-card bg-card/80 backdrop-blur-sm p-4 sm:p-5 md:p-6 border border-border/50 hover:glass-glow transition-all duration-300">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/90 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">
                  Redes sociais
                </h3>
                <a
                  href="https://instagram.com/gutaplast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-dark transition-colors text-sm sm:text-base"
                >
                  @gutaplast
                </a>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
            <div className="absolute inset-0 backdrop-blur-sm bg-primary/20" />
            <div className="relative z-10 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-3 sm:mb-4">
                Solicite seu orçamento agora
              </h3>
              <p className="text-sm sm:text-base text-primary-foreground/90 mb-6 sm:mb-8">
                Nossa equipe está pronta para entender suas necessidades e oferecer a melhor solução em embalagens de ráfia para o seu negócio.
              </p>
              <div className="space-y-3 sm:space-y-4">
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 sm:gap-3 w-full px-6 sm:px-8 py-3 sm:py-4 bg-primary-foreground/95 backdrop-blur-sm text-primary rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-foreground transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 sm:w-6 sm:h-6 fill-current"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chamar no WhatsApp
                </a>
                <a
                  href="mailto:contato@gutaplast.com.br"
                  className="flex items-center justify-center gap-2 sm:gap-3 w-full px-6 sm:px-8 py-3 sm:py-4 glass-dark border border-primary-foreground/30 text-primary-foreground rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-foreground/20 transition-all duration-200 hover:scale-[1.02]"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                  Enviar e-mail
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { Factory, Truck, FlaskConical, Sofa, Package, Wrench } from "lucide-react";

const segments = [
  {
    icon: Factory,
    title: "Metalúrgica",
    description: "Embalagens resistentes para peças e componentes metálicos.",
  },
  {
    icon: Truck,
    title: "Logística",
    description: "Soluções para transporte e armazenagem de mercadorias.",
  },
  {
    icon: FlaskConical,
    title: "Química",
    description: "Embalagens seguras para produtos químicos e insumos.",
  },
  {
    icon: Sofa,
    title: "Estofados",
    description: "Proteção ideal para materiais de estofamento e espumas.",
  },
  {
    icon: Package,
    title: "Agronegócio",
    description: "Sacos para grãos, sementes e insumos agrícolas.",
  },
  {
    icon: Wrench,
    title: "Construção",
    description: "Embalagens para materiais de construção e acabamento.",
  },
];

const Segments = () => {
  return (
    <section id="segmentos" className="py-12 sm:py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Segmentos que <span className="text-gradient">atendemos</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground px-2">
            Fornecemos sacos e tecido de ráfia personalizados para todos os segmentos que precisam de materiais resistentes e de qualidade.
          </p>
        </div>

        {/* Segments Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="group glass-card bg-card/80 backdrop-blur-sm border border-border/50 p-4 sm:p-6 md:p-8 text-center card-hover hover:glass-glow transition-all duration-300"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 md:mb-6 group-hover:bg-primary transition-colors duration-300 border border-primary/20">
                <segment.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-heading font-bold text-foreground mb-1 sm:mb-2 md:mb-3">
                {segment.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground">{segment.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-10 sm:mt-12 md:mt-16 relative overflow-hidden rounded-xl sm:rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light" />
          <div className="absolute inset-0 backdrop-blur-sm bg-primary/30" />
          <div className="relative z-10 p-6 sm:p-8 md:p-12 text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-3 sm:mb-4">
              Precisa de uma solução personalizada?
            </h3>
            <p className="text-sm sm:text-base text-primary-foreground/90 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Entendemos que cada negócio tem necessidades únicas. Entre em contato conosco e desenvolveremos a solução ideal para você.
            </p>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                const element = document.querySelector("#contato");
                if (element) {
                  const headerOffset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
              }}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary-foreground/90 backdrop-blur-sm text-primary rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-foreground transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Fale conosco
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Segments;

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
    <section id="segmentos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Segmentos que <span className="text-gradient">atendemos</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Fornecemos sacos e tecido de ráfia personalizados para todos os segmentos que precisam de materiais resistentes e de qualidade.
          </p>
        </div>

        {/* Segments Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 text-center card-hover"
            >
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors duration-300">
                <segment.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {segment.title}
              </h3>
              <p className="text-muted-foreground">{segment.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-4">
            Precisa de uma solução personalizada?
          </h3>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Entendemos que cada negócio tem necessidades únicas. Entre em contato conosco e desenvolveremos a solução ideal para você.
          </p>
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-foreground text-primary rounded-lg font-semibold text-lg hover:bg-primary-foreground/90 transition-all duration-200"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </section>
  );
};

export default Segments;

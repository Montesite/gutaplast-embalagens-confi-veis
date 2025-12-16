import { Target, Eye, Heart, Award, Clock, Shield, Leaf, Users } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Qualidade sem concessões",
    description: "Entregamos produtos resistentes, bem acabados e consistentes em cada pedido.",
  },
  {
    icon: Users,
    title: "Foco no cliente",
    description: "Entendemos a necessidade de cada cliente para oferecer soluções personalizadas e eficientes.",
  },
  {
    icon: Clock,
    title: "Compromisso com prazos",
    description: "Produzir bem é importante; entregar no prazo é essencial.",
  },
  {
    icon: Shield,
    title: "Transparência e confiança",
    description: "Relações claras, honestas e duradouras com clientes, fornecedores e colaboradores.",
  },
  {
    icon: Leaf,
    title: "Responsabilidade ambiental",
    description: "Buscamos reduzir impactos, otimizar recursos e apoiar práticas mais sustentáveis.",
  },
];

const About = () => {
  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-24 lg:py-32 bg-background">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Sobre a <span className="text-gradient">GUTAPLAST</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground px-2">
            Após anos trabalhando em outras empresas, o sonho de abrir a própria se tornou possível com a compra de um terreno que surgiu no mercado inesperadamente. Conseguimos dar esse salto ousado com nosso próprio galpão, com um espaço pensado do zero para eficiência e sustentabilidade.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
          <div className="glass-card bg-secondary/80 backdrop-blur-sm p-5 sm:p-6 md:p-8 card-hover glass-glow">
            <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Target className="w-6 h-6 sm:w-7 sm:h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground">Missão</h3>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Fabricar sacos de ráfia personalizados com qualidade, eficiência e responsabilidade, oferecendo soluções resistentes e sob medida que protejam, valorizem e fortaleçam os produtos e as marcas dos nossos clientes.
            </p>
          </div>

          <div className="glass-card bg-secondary/80 backdrop-blur-sm p-5 sm:p-6 md:p-8 card-hover glass-glow">
            <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Eye className="w-6 h-6 sm:w-7 sm:h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground">Visão</h3>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Ser referência em sacos de ráfia personalizados, reconhecida pela confiabilidade, bom e rápido atendimento e pelo compromisso com sustentabilidade e parceria de longo prazo com nossos clientes.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-foreground">Nossos valores</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 md:gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="glass-card bg-card/80 backdrop-blur-sm border border-border/50 p-4 sm:p-5 md:p-6 text-center card-hover hover:glass-glow transition-all duration-300"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 backdrop-blur-sm rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <value.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2 text-sm sm:text-base">{value.title}</h4>
              <p className="text-xs sm:text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

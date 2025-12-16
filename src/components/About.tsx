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
    <section id="sobre" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Sobre a <span className="text-gradient">GUTAPLAST</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Após anos trabalhando em outras empresas, o sonho de abrir a própria se tornou possível com a compra de um terreno que surgiu no mercado inesperadamente. Conseguimos dar esse salto ousado com nosso próprio galpão, com um espaço pensado do zero para eficiência e sustentabilidade.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-secondary rounded-2xl p-8 card-hover">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                <Target className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground">Missão</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Fabricar sacos de ráfia personalizados com qualidade, eficiência e responsabilidade, oferecendo soluções resistentes e sob medida que protejam, valorizem e fortaleçam os produtos e as marcas dos nossos clientes.
            </p>
          </div>

          <div className="bg-secondary rounded-2xl p-8 card-hover">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                <Eye className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground">Visão</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Ser referência em sacos de ráfia personalizados, reconhecida pela confiabilidade, bom e rápido atendimento e pelo compromisso com sustentabilidade e parceria de longo prazo com nossos clientes.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-primary" />
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">Nossos valores</h3>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 text-center card-hover"
            >
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">{value.title}</h4>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

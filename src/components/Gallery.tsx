import factoryInterior from "@/assets/factory-interior.png";
import factoryExterior from "@/assets/factory-exterior.png";
import factoryMachine from "@/assets/factory-machine.jpg";
import factorySolar from "@/assets/factory-solar.jpg";

const galleryItems = [
  {
    image: factoryInterior,
    title: "Área de produção",
    description: "Nosso espaço produtivo organizado e eficiente",
  },
  {
    image: factoryExterior,
    title: "Fachada da empresa",
    description: "Instalações próprias em São Paulo",
  },
  {
    image: factoryMachine,
    title: "Maquinário industrial",
    description: "Equipamentos modernos para produção de qualidade",
  },
  {
    image: factorySolar,
    title: "Energia sustentável",
    description: "Painéis solares para produção mais verde",
  },
];

const Gallery = () => {
  return (
    <section id="estrutura" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Nossa <span className="text-gradient">estrutura</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Conheça nossas instalações modernas, projetadas do zero para eficiência e sustentabilidade.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg card-hover"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-background mb-1">
                    {item.title}
                  </h3>
                  <p className="text-background/80 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

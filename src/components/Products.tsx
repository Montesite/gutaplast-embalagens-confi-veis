import productBags from "@/assets/product-bags.jpg";
import productFabric from "@/assets/product-fabric.jpg";
import productStrips from "@/assets/product-strips.jpg";

const products = [
  {
    title: "Sacos de ráfia personalizados",
    description:
      "Fabricamos sacos de ráfia de todos os tamanhos, personalizados com a marca do seu cliente. Resistentes, versáteis e ideais para diversos segmentos industriais.",
    image: productBags,
    features: ["Todos os tamanhos", "Impressão personalizada", "Alta resistência"],
  },
  {
    title: "Tecido de ráfia",
    description:
      "Tecido de ráfia de alta qualidade para aplicações industriais diversas. Material resistente e durável para suas necessidades específicas.",
    image: productFabric,
    features: ["Alta durabilidade", "Versatilidade", "Qualidade premium"],
  },
  {
    title: "Faixas de ráfia",
    description:
      "Faixas de ráfia para amarração, embalagem e diversas aplicações industriais. Solução prática e econômica para o seu negócio.",
    image: productStrips,
    features: ["Diversas larguras", "Resistente", "Custo-benefício"],
  },
];

const Products = () => {
  return (
    <section id="produtos" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Nossos <span className="text-gradient">produtos</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Oferecemos uma linha completa de produtos em ráfia para atender às mais diversas necessidades do mercado industrial.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <article
              key={index}
              className="bg-card rounded-2xl overflow-hidden shadow-lg card-hover group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {product.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {product.features.map((feature, i) => (
                    <li
                      key={i}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full font-medium"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary-dark transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Solicitar orçamento
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;

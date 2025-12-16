import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold text-primary-foreground mb-4 sm:mb-6 opacity-0 animate-fade-in">
            GUTAPLAST
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-3 sm:mb-4 opacity-0 animate-fade-in animation-delay-200 font-light">
            Indústria e comércio de embalagens
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 mb-8 sm:mb-10 opacity-0 animate-fade-in animation-delay-400 max-w-2xl mx-auto px-2">
            Soluções em ráfia que sustentam o seu negócio. Fabricamos sacos de ráfia personalizados com qualidade, eficiência e responsabilidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center opacity-0 animate-fade-in animation-delay-600 px-4 sm:px-0">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary-foreground text-primary rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-foreground/90 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Solicitar orçamento
            </a>
            <a
              href="#produtos"
              onClick={(e) => {
                e.preventDefault();
                const element = document.querySelector("#produtos");
                if (element) {
                  const headerOffset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary-foreground/10 border-2 border-primary-foreground/60 text-primary-foreground rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-foreground/20 hover:border-primary-foreground transition-all duration-200"
            >
              Conheça nossos produtos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

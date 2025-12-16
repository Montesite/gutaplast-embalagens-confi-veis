import { useEffect, useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{ 
          backgroundImage: `url(${heroBg})`,
          transform: `translateY(${scrollY * 0.5}px) scale(1.1)`
        }}
      >
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Floating Glass Decorations - hidden on very small screens */}
      <div className="hidden xs:block absolute top-20 left-5 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 md:w-48 md:h-48 rounded-full glass-dark opacity-30 float-subtle" />
      <div className="hidden xs:block absolute bottom-32 right-5 sm:right-10 w-16 h-16 sm:w-24 sm:h-24 md:w-36 md:h-36 rounded-full glass-dark opacity-20 float-subtle animation-delay-400" />
      <div className="hidden sm:block absolute top-1/3 right-1/4 w-16 h-16 sm:w-24 sm:h-24 rounded-full glass-dark opacity-25 float-subtle animation-delay-600" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center pt-20 xs:pt-24 pb-8 xs:pb-12 px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Glassmorphism Card */}
          <div className="glass-card-dark p-5 sm:p-8 md:p-10 lg:p-12 glass-glow">
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold text-primary-foreground mb-3 sm:mb-4 md:mb-6 animate-fade-in">
              GUTAPLAST
            </h1>

            <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-2 sm:mb-3 md:mb-4 animate-fade-in animation-delay-200 font-light">
              Indústria e comércio de embalagens
            </h2>

            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-primary-foreground/80 mb-6 sm:mb-8 md:mb-10 animate-fade-in animation-delay-400 max-w-2xl mx-auto px-1 sm:px-2">
              Soluções em ráfia que sustentam o seu negócio. Fabricamos sacos de ráfia personalizados com qualidade, eficiência e responsabilidade.
            </p>

            <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 justify-center animate-fade-in animation-delay-600 px-2 sm:px-4 md:px-0">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 xs:px-5 sm:px-6 md:px-8 py-2.5 xs:py-3 sm:py-3.5 md:py-4 bg-primary-foreground text-primary rounded-lg font-semibold text-sm xs:text-base sm:text-lg hover:bg-primary-foreground/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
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
                className="inline-flex items-center justify-center gap-2 px-4 xs:px-5 sm:px-6 md:px-8 py-2.5 xs:py-3 sm:py-3.5 md:py-4 glass-dark border border-primary-foreground/30 text-primary-foreground rounded-lg font-semibold text-sm xs:text-base sm:text-lg hover:bg-white/20 transition-all duration-200 hover:scale-105"
              >
                Conheça nossos produtos
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;

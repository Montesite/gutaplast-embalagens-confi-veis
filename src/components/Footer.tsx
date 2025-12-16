import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-8 sm:py-10 md:py-12">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Logo & Description */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <img src={logo} alt="GUTAPLAST Logo" className="h-8 sm:h-10 w-auto brightness-0 invert" />
              <span className="font-heading font-bold text-lg sm:text-xl">GUTAPLAST</span>
            </div>
            <p className="text-background/70 text-xs sm:text-sm leading-relaxed">
              Soluções em ráfia que sustentam o seu negócio. Fabricamos sacos de ráfia personalizados com qualidade, eficiência e responsabilidade.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Links rápidos</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {["Início", "Sobre", "Estrutura", "Produtos", "Segmentos", "Contato"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                    className="text-background/70 hover:text-background transition-colors text-xs sm:text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contato</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-background/70">
              <li>Rua Serrana, 645, Cidade Líder</li>
              <li>São Paulo - SP, 08285-010</li>
              <li>
                <a href="mailto:contato@gutaplast.com.br" className="hover:text-background transition-colors break-words">
                  contato@gutaplast.com.br
                </a>
              </li>
              <li>CNPJ: 43.460.045/0001-51</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6 sm:pt-8 text-center">
          <p className="text-background/60 text-xs sm:text-sm">
            © {currentYear} GUTAPLAST Indústria e Comércio de Embalagens. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

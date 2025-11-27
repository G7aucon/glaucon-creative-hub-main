import heroImage from "@/assets/hero-design.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-primary font-medium tracking-wider uppercase text-sm">
                Designer Gráfico & UI/UX
              </p>
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-none">
                Glaucon
                <br />
                Robson
              </h1>
            </div>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed">
              Transformando ideias em experiências visuais marcantes há mais de 8 anos.
              Especialista em branding, motion graphics e design digital.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects">
                <button className="bg-primary text-primary-foreground px-8 py-4 font-semibold hover:opacity-90 transition-opacity">
                  Ver Projetos
                </button>
              </a>
              <a href="#contact">
                <button className="border border-border text-foreground px-8 py-4 font-semibold hover:bg-secondary transition-colors">
                  Entrar em Contato
                </button>
              </a>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="aspect-[4/3] rounded-sm overflow-hidden">
              <img
                src={heroImage}
                alt="Design workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary/10 -z-10 rounded-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

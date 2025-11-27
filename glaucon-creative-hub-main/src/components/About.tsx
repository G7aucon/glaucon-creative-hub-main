const About = () => {
  return (
    <section id="about" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 animate-fade-in">
            <p className="text-primary font-medium tracking-wider uppercase text-sm">
              Sobre Mim
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-bold">
              Criatividade com
              <br />
              <span className="text-primary">Propósito</span>
            </h2>
          </div>

          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <p>
              Olá, meu nome é <span className="text-foreground font-semibold">Glaucon Robson de Brito</span>, e sou designer gráfico com mais de 8 anos de experiência. Durante esse período, tive a oportunidade de trabalhar em diversos projetos em diferentes setores do mercado, como criação de conteúdo para mídias sociais, fotografia, produção de vídeos, direção editorial, design de materiais esportivos, entre outros.
            </p>
            <p>
              Essa variedade de experiências me proporcionou um amplo conhecimento na área do design e uma compreensão profunda das necessidades e desafios de cada setor.
            </p>
            <p>
              Sou formado como técnico em Design Gráfico e atualmente estou cursando Sistemas para Internet na graduação. Além disso, estou realizando uma especialização em <span className="text-primary font-semibold">UI/UX Design</span> com o objetivo de aprofundar ainda mais meus conhecimentos e aprimorar minhas habilidades.
            </p>
            <p className="text-foreground font-medium text-xl">
              Em resumo, sou um profissional apaixonado por design e tecnologia, com vasta experiência e conhecimento em diversas áreas, sempre em busca de aprendizado e crescimento profissional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

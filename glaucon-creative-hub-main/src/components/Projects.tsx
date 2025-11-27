import { ArrowUpRight } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Rebrand MBM Gestão de Projetos",
      description:
        "Reformulação integral da marca, reposicionando a MBM no mercado com uma identidade moderna, sólida e alinhada à sua evolução. Redefinição de linguagem visual, diretrizes de comunicação e storytelling institucional.",
      category: "Branding",
    },
    {
      title: "Marketing Prefeitura de Jales",
      description:
        "Criação e organização da nova base estratégica de marketing do município. Estruturação de processos, diretrizes de comunicação, identidade para campanhas oficiais e alinhamento entre setores internos.",
      category: "Marketing Institucional",
    },
    {
      title: "Marcas para Empresas SP",
      description:
        "Concepção de diversas marcas na cidade de São Paulo, com identidades visuais únicas, manuais de marca completos e posicionamento estratégico. Projetos pensados para transmitir personalidade e valor competitivo.",
      category: "Identidade Visual",
    },
  ];

  return (
    <section id="projects" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="space-y-16">
          <div className="space-y-4 max-w-2xl animate-fade-in">
            <p className="text-primary font-medium tracking-wider uppercase text-sm">
              Projetos Recentes
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-bold">
              Atuação
              <br />
              <span className="text-primary">Profissional</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Ao longo dos últimos anos, tenho me dedicado à construção de marcas e ao
              desenvolvimento de estratégias que conectam propósito, estética e resultado.
            </p>
          </div>

          <div className="space-y-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group bg-card border border-border p-8 md:p-12 hover:border-primary transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-primary text-sm font-medium tracking-wider uppercase">
                        {project.category}
                      </p>
                      <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                        {project.title}
                      </h3>
                    </div>
                    <div className="w-12 h-12 border border-border rounded-full flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                      <ArrowUpRight className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

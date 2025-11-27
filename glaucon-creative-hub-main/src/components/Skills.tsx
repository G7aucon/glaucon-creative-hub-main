import { Palette, Monitor, Clapperboard, Camera, Video, Sparkles } from "lucide-react";

const Skills = () => {
  const skills = [
    { name: "Designer Gráfico", icon: Palette },
    { name: "Web Designer", icon: Monitor },
    { name: "Motion Graphic", icon: Clapperboard },
    { name: "Vídeo Maker", icon: Video },
    { name: "Fotógrafo", icon: Camera },
    { name: "UI/UX Designer", icon: Sparkles },
  ];

  return (
    <section id="skills" className="py-32">
      <div className="container mx-auto px-6">
        <div className="space-y-16">
          <div className="space-y-4 max-w-2xl animate-fade-in">
            <p className="text-primary font-medium tracking-wider uppercase text-sm">
              Habilidades
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-bold">
              Expertise
              <br />
              Multidisciplinar
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="group bg-card border border-border p-8 hover:border-primary transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {skill.name}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

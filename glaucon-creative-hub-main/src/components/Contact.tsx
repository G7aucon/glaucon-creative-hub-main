import { Mail, Phone, Linkedin, Instagram } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Telefone",
      value: "11 96141-5060",
      href: "tel:+5511961415060",
    },
    {
      icon: Mail,
      label: "E-mail",
      value: "glaucon.k@gmail.com",
      href: "mailto:glaucon.k@gmail.com",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/glaucon-k",
      href: "https://www.linkedin.com/in/glaucon-k/",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@eu.underdog",
      href: "https://instagram.com/eu.underdog",
    },
  ];

  return (
    <section id="contact" className="py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-4 animate-fade-in">
            <p className="text-primary font-medium tracking-wider uppercase text-sm">
              Contato
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold">
              Vamos criar
              <br />
              algo <span className="text-primary">incrível</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
              Estou sempre aberto a novos projetos e colaborações. Se você tem uma ideia
              ou apenas quer conversar sobre design, fique à vontade para entrar em contato.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group bg-card border border-border p-8 hover:border-primary transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-sm">{item.label}</p>
                      <p className="font-semibold text-foreground text-lg">{item.value}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

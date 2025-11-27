const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Glaucon Robson de Brito. Todos os direitos reservados.
          </p>
          <p className="font-display text-2xl font-bold text-foreground">GB</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

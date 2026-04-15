import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 px-4">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <h3 className="font-display text-2xl">FORGE STUDIO</h3>
        <p className="text-muted-foreground text-sm mt-1">Rua do Exemplo 123, Leiria · +351 912 345 678</p>
      </div>
      <div className="flex items-center gap-5">
        <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
          <Instagram className="w-5 h-5" />
        </a>
        <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
          <Facebook className="w-5 h-5" />
        </a>
        <a href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
          <Youtube className="w-5 h-5" />
        </a>
      </div>
      <p className="text-muted-foreground text-xs">© 2026 Forge Studio. Todos os direitos reservados.</p>
    </div>
  </footer>
);

export default Footer;

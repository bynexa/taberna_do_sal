import { Facebook, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground px-4 py-12 text-primary-foreground/70">
      <div className="mx-auto max-w-6xl flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-heading text-xl text-primary-foreground">Taberna do Sal</p>
          <p className="mt-1 font-body text-sm">Leiria, Portugal · Cozinha portuguesa com brasa e mar</p>
        </div>
        <div className="flex gap-5">
          <a href="#" aria-label="Facebook" className="transition-colors hover:text-accent">
            <Facebook className="h-5 w-5" />
          </a>
          <a href="#" aria-label="Instagram" className="transition-colors hover:text-accent">
            <Instagram className="h-5 w-5" />
          </a>
          <a href="mailto:info@tabernadosal.pt" aria-label="Email" className="transition-colors hover:text-accent">
            <Mail className="h-5 w-5" />
          </a>
        </div>
        <p className="font-body text-xs">© {new Date().getFullYear()} Taberna do Sal. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;

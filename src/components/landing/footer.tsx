import { Stethoscope } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center space-x-2">
            <Stethoscope className="h-6 w-6 text-primary" />
            <span className="font-bold">PhysioManager</span>
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} PhysioManager. Todos os direitos reservados.
          </p>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground hover:underline">
            Termos de Serviço
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground hover:underline">
            Política de Privacidade
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;

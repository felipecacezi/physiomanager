import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Stethoscope } from "lucide-react";
import Link from "next/link";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Stethoscope className="h-6 w-6" />
            <span className="font-bold font-headline">PhysioManager</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Funcionalidades</Link>
            <Link href="#testimonials" className="transition-colors hover:text-foreground/80 text-foreground/60">Depoimentos</Link>
            <Link href="#cta" className="transition-colors hover:text-foreground/80 text-foreground/60">Começar</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <Link href="/login">Entrar</Link>
          </Button>
          <Button asChild variant="default" className="hidden md:inline-flex">
            <Link href="/signup">Comece Agora</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full py-6">
                <Link href="/" className="mb-8 flex items-center space-x-2">
                  <Stethoscope className="h-6 w-6" />
                  <span className="font-bold font-headline">PhysioManager</span>
                </Link>
                <nav className="flex flex-col space-y-4 text-lg font-medium">
                  <Link href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Funcionalidades</Link>
                  <Link href="#testimonials" className="transition-colors hover:text-foreground/80 text-foreground/60">Depoimentos</Link>
                  <Link href="#cta" className="transition-colors hover:text-foreground/80 text-foreground/60">Começar</Link>
                </nav>
                <div className="mt-auto flex flex-col space-y-2">
                  <Button asChild variant="outline">
                    <Link href="/login">Entrar</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Comece Agora</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;


import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Stethoscope } from "lucide-react";
import Link from "next/link";

export default function PhysiotherapistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-4 md:px-8">
        <Link href="/physiotherapist" className="flex items-center gap-2 text-lg font-semibold">
          <Stethoscope className="h-6 w-6 text-primary" />
          <span>PhysioManager</span>
          <span className="font-normal text-muted-foreground">| Área do Fisioterapeuta</span>
        </Link>
        <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="font-semibold">Dr. Ricardo Alves</p>
                <p className="text-xs text-muted-foreground">ricardo.alves@example.com</p>
            </div>
            <Avatar>
                <AvatarImage src="https://picsum.photos/seed/ricardo/100/100" alt="Dr. Ricardo Alves" />
                <AvatarFallback>RA</AvatarFallback>
            </Avatar>
            <Button variant="outline" asChild>
                <Link href="/login">Sair</Link>
            </Button>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

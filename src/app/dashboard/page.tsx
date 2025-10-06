
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, User, UserCog } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            <Card>
                <CardHeader className="pb-4">
                    <CardTitle>Bem-vindo ao PhysioManager!</CardTitle>
                    <CardDescription>
                    Use os portais abaixo para acessar as diferentes áreas do sistema.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>
                    O menu lateral continuará sendo seu principal meio de navegação na área administrativa.
                    </p>
                </CardContent>
            </Card>
        </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8">
        <Link href="/dashboard/schedule">
            <Card className="flex flex-col h-full hover:bg-muted/50 transition-colors">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/20 text-primary p-3 rounded-md">
                            <UserCog className="h-6 w-6" />
                        </div>
                        <CardTitle>Portal do Administrador</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                        Acesse todas as ferramentas de gestão da clínica, incluindo agenda, pacientes, finanças e configurações.
                    </p>
                </CardContent>
                <div className="flex items-center p-6 pt-0 text-primary font-medium">
                    Acessar Gestão <ArrowRight className="ml-2 h-4 w-4" />
                </div>
            </Card>
        </Link>
        <Link href="/physiotherapist">
            <Card className="flex flex-col h-full hover:bg-muted/50 transition-colors">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/20 text-primary p-3 rounded-md">
                            <User className="h-6 w-6" />
                        </div>
                        <CardTitle>Portal do Fisioterapeuta</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                        Visualize sua agenda pessoal, horários e comissões por atendimento de forma simplificada.
                    </p>
                </CardContent>
                <div className="flex items-center p-6 pt-0 text-primary font-medium">
                    Acessar Portal <ArrowRight className="ml-2 h-4 w-4" />
                </div>
            </Card>
        </Link>
      </div>
    </main>
  );
}

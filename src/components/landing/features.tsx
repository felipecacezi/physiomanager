import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, CircleDollarSign, TrendingUp, BedDouble, LayoutDashboard } from 'lucide-react';

const features = [
  {
    icon: <Users className="h-8 w-8 text-accent-foreground" />,
    title: 'Gestão de Pacientes',
    description: 'Centralize informações, histórico médico e contatos dos seus pacientes de forma segura e acessível.',
  },
  {
    icon: <Calendar className="h-8 w-8 text-accent-foreground" />,
    title: 'Agendamento Inteligente',
    description: 'Organize a agenda de terapeutas e pacientes com um calendário integrado e fácil de usar.',
  },
  {
    icon: <CircleDollarSign className="h-8 w-8 text-accent-foreground" />,
    title: 'Controle Financeiro',
    description: 'Gerencie contas a pagar e a receber, acompanhe pagamentos e gere faturas com simplicidade.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-accent-foreground" />,
    title: 'Acompanhamento de Evolução',
    description: 'Documente sessões, planos de tratamento e relatórios de progresso para um cuidado mais eficaz.',
  },
  {
    icon: <BedDouble className="h-8 w-8 text-accent-foreground" />,
    title: 'Gestão de Salas',
    description: 'Otimize o uso das suas salas de tratamento, com um sistema inteligente que resolve conflitos de reserva.',
  },
  {
    icon: <LayoutDashboard className="h-8 w-8 text-accent-foreground" />,
    title: 'Portal do Terapeuta',
    description: 'Um espaço dedicado para fisioterapeutas consultarem suas agendas, pacientes e ganhos.',
  },
];

const Features = () => {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-accent px-3 py-1 text-sm text-accent-foreground">Nossos Recursos</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Tudo o que sua clínica precisa</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              O PhysioManager foi desenhado para otimizar cada aspecto da sua clínica, permitindo que você se concentre no que realmente importa: seus pacientes.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {features.map((feature, index) => (
            <Card key={index} className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-accent rounded-md p-3">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

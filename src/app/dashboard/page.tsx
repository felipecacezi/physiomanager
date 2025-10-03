import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle>Bem-vindo ao seu Painel!</CardTitle>
            <CardDescription>
              Aqui você poderá gerenciar sua clínica de fisioterapia.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              Use o menu lateral para navegar pelas funcionalidades do sistema.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

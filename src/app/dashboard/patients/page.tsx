import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PatientsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Pacientes</CardTitle>
            <CardDescription>
              Gerencie os pacientes da sua clínica.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              Em breve, aqui você poderá visualizar e gerenciar todos os seus pacientes.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

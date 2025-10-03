import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';

export default function DashboardPage() {
  return (
    <SidebarInset>
      <main className="p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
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
    </SidebarInset>
  );
}

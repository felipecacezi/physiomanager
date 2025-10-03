
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
    return (
        <div className="flex min-h-dvh flex-col bg-muted/40">
            {/* TODO: Add Sidebar and Header for the dashboard */}
            <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8">
                <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle>Bem-vindo ao seu Painel!</CardTitle>
                            <CardDescription>
                                Aqui você poderá gerenciar sua clínica de fisioterapia.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                           <p>Em breve, mais funcionalidades estarão disponíveis aqui.</p>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}

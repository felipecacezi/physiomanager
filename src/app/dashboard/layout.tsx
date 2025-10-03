import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <div className="flex flex-col flex-1">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 md:px-6">
            <SidebarTrigger className="md:hidden"/>
            <div className="flex-1">
                {/* Você pode adicionar outros elementos de cabeçalho aqui, como um campo de busca ou perfil de usuário */}
            </div>
        </header>
        {children}
      </div>
    </SidebarProvider>
  );
}

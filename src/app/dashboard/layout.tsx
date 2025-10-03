import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex">
        <DashboardSidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex h-14 items-center gap-4 border-b bg-background px-4 md:px-6">
              <SidebarTrigger className="md:hidden"/>
              <div className="flex-1 ml-auto flex items-center justify-end gap-2">
              </div>
          </header>
          {children}
        </div>
      </div>
    </SidebarProvider>
  );
}

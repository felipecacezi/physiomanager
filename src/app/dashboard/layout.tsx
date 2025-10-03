import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-background px-4 md:px-6 sticky top-0 z-30">
              <SidebarTrigger className="md:hidden"/>
              <div className="flex-1 ml-auto flex items-center justify-end gap-2">
              </div>
          </header>
          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

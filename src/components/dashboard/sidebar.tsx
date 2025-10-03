"use client";

import {
  Calendar,
  CircleDollarSign,
  LayoutDashboard,
  Settings,
  Stethoscope,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/patients",
    label: "Pacientes",
    icon: Users,
  },
  {
    href: "/dashboard/schedule",
    label: "Agenda",
    icon: Calendar,
  },
  {
    href: "/dashboard/financial",
    label: "Financeiro",
    icon: CircleDollarSign,
  },
  {
    href: "/dashboard/settings",
    label: "Configurações",
    icon: Settings,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader className="flex justify-between">
        <div className={`flex items-center gap-2 ${state === 'collapsed' ? 'justify-center w-full' : ''}`}>
            <Stethoscope className="size-6 text-primary flex-shrink-0" />
            <span className={`text-lg font-semibold overflow-hidden transition-all duration-300 ${state === 'collapsed' ? 'w-0' : 'w-auto'}`}>
              PhysioManager
            </span>
        </div>
        <SidebarTrigger className={`hidden md:flex ${state === 'collapsed' ? 'absolute right-2' : ''}`} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                icon={<item.icon />}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

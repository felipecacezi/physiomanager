
"use client";

import {
  Calendar,
  CircleDollarSign,
  HeartPulse,
  LayoutDashboard,
  PanelLeft,
  Settings,
  Stethoscope,
  Users,
  ShieldCheck,
  ClipboardList,
  Truck,
  BookUser,
  BedDouble,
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
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/schedule",
    label: "Agenda",
    icon: Calendar,
  },
  {
    href: "/dashboard/patients",
    label: "Pacientes",
    icon: Users,
  },
  {
    href: "/dashboard/physiotherapists",
    label: "Fisioterapeutas",
    icon: HeartPulse,
  },
  {
    href: "/dashboard/rooms",
    label: "Salas",
    icon: BedDouble,
  },
  {
    href: "/dashboard/agreements",
    label: "Convênios",
    icon: ShieldCheck,
  },
  {
    href: "/dashboard/procedures",
    label: "Procedimentos",
    icon: ClipboardList,
  },
   {
    href: "/dashboard/suppliers",
    label: "Fornecedores",
    icon: Truck,
  },
  {
    href: "/dashboard/phonebook",
    label: "Lista Telefônica",
    icon: BookUser,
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
  const { state, toggleSidebar } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader 
        className="flex items-center cursor-pointer"
        onClick={toggleSidebar}
      >
        <Stethoscope className="size-6 text-primary flex-shrink-0" />
        <span className={`text-lg font-semibold overflow-hidden transition-all duration-300 ${state === 'collapsed' ? 'w-0' : 'w-auto ml-2'}`}>
          PhysioManager
        </span>
        <PanelLeft className={`ml-auto h-6 w-6 transition-transform duration-300 ${state === 'expanded' ? '' : 'rotate-180'} ${state === 'collapsed' ? 'hidden' : 'hidden md:flex'}`} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href) && (item.href === '/dashboard' ? pathname === item.href : true)}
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

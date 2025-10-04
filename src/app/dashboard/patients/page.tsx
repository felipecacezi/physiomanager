
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { patients, type Patient } from './data';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { PatientDialog } from '@/components/dashboard/patient-dialog';
import { useToast } from "@/hooks/use-toast";
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function PatientsPage() {
  const [patientList, setPatientList] = React.useState<Patient[]>(patients);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(null);
  const { toast } = useToast();

  const handleOpenModalForCreate = () => {
    setSelectedPatient(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };
  
  const handleSavePatient = (data: Omit<Patient, 'id' | 'lastAppointment'>) => {
    if (selectedPatient) {
      const updatedList = patientList.map((p) =>
        p.id === selectedPatient.id ? { ...p, ...data } : p
      );
      setPatientList(updatedList);
       toast({
        title: "Paciente Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      const newPatient: Patient = {
        id: (patientList.length + 1).toString(),
        ...data,
        lastAppointment: new Date().toLocaleDateString('pt-BR'),
      };
      setPatientList([newPatient, ...patientList]);
      toast({
        title: "Paciente Adicionado",
        description: `${data.name} foi adicionado à sua lista de pacientes.`,
      })
    }
    setIsModalOpen(false);
  };

  const handleDeletePatient = (patientId: string) => {
    setPatientList(patientList.filter(p => p.id !== patientId));
    toast({
        variant: "destructive",
        title: "Paciente Excluído",
        description: "O paciente foi removido da sua lista.",
    });
  };

  const columns: DataTableColumn<Patient>[] = [
    {
      accessorKey: 'name',
      header: 'Nome',
      cell: (data) => <div className="font-medium">{data.name}</div>,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: (data) => <div>{data.email}</div>,
    },
    {
      accessorKey: 'phone',
      header: 'Telefone',
      cell: (data) => <div>{data.phone}</div>,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (data) => (
        <Badge variant={data.status === 'active' ? 'default' : 'destructive'}>
          {data.status === 'active' ? 'Ativo' : 'Inativo'}
        </Badge>
      ),
    },
    {
        accessorKey: 'lastAppointment',
        header: 'Última Consulta',
        cell: (data) => <div>{data.lastAppointment}</div>,
    },
    {
      accessorKey: (data) => data.id,
      header: <div className="text-right">Ações</div>,
      cell: (data) => (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Abrir menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Ações</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleOpenModalForEdit(data)}>
                <Pencil className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => handleDeletePatient(data.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <>
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <DataTable
          columns={columns}
          data={patientList}
          searchKey="name"
          searchPlaceholder="Buscar paciente por nome..."
          title="Pacientes"
          description="Gerencie os pacientes da sua clínica."
        >
            <Button onClick={handleOpenModalForCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Paciente
            </Button>
        </DataTable>
      </main>
      <PatientDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        patient={selectedPatient}
        onSave={handleSavePatient}
      />
    </>
  );
}

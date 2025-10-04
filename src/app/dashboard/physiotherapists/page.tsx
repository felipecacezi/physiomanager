
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { physiotherapists, type Physiotherapist } from './data';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { PhysiotherapistDialog } from '@/components/dashboard/physiotherapist-dialog';
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type PhysiotherapistFormData = Omit<Physiotherapist, 'id' | 'color'> & { password?: string };

export default function PhysiotherapistsPage() {
  const [physiotherapistList, setPhysiotherapistList] = React.useState<Physiotherapist[]>(physiotherapists);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedPhysiotherapist, setSelectedPhysiotherapist] = React.useState<Physiotherapist | null>(null);
  const { toast } = useToast();

  const handleOpenModalForCreate = () => {
    setSelectedPhysiotherapist(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (physiotherapist: Physiotherapist) => {
    setSelectedPhysiotherapist(physiotherapist);
    setIsModalOpen(true);
  };
  
  const handleSavePhysiotherapist = (data: PhysiotherapistFormData) => {
    const { password, ...physioData } = data;

    if (selectedPhysiotherapist) {
      const updatedList = physiotherapistList.map((p) =>
        p.id === selectedPhysiotherapist.id ? { ...p, ...physioData } : p
      );
      setPhysiotherapistList(updatedList);
       toast({
        title: "Fisioterapeuta Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      const newPhysiotherapist: Physiotherapist = {
        id: (physiotherapistList.length + 1).toString(),
        color: `hsl(${Math.random() * 360}, 70%, 50%)`, // Random color
        ...physioData,
      };
      setPhysiotherapistList([newPhysiotherapist, ...physiotherapistList]);
      toast({
        title: "Fisioterapeuta Adicionado",
        description: `${data.name} foi adicionado à sua lista.`,
      })
    }
    if (password) {
        console.log("Senha para o fisioterapeuta", data.name, ":", password)
    }

    setIsModalOpen(false);
  };

  const handleDeletePhysiotherapist = (physiotherapistId: string) => {
    setPhysiotherapistList(physiotherapistList.filter(p => p.id !== physiotherapistId));
    toast({
        variant: "destructive",
        title: "Fisioterapeuta Excluído",
        description: "O fisioterapeuta foi removido da sua lista.",
    });
  };

  const columns: DataTableColumn<Physiotherapist>[] = [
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
      accessorKey: 'crefito',
      header: 'CREFITO',
      cell: (data) => <div>{data.crefito}</div>,
    },
    {
      accessorKey: 'commission',
      header: 'Comissão',
      cell: (data) => <div>{data.commission}%</div>,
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
                onClick={() => handleDeletePhysiotherapist(data.id)}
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
          data={physiotherapistList}
          searchKey="name"
          searchPlaceholder="Buscar por nome..."
          title="Fisioterapeutas"
          description="Gerencie os fisioterapeutas da sua clínica."
        >
            <Button onClick={handleOpenModalForCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Fisioterapeuta
            </Button>
        </DataTable>
      </main>
      <PhysiotherapistDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        physiotherapist={selectedPhysiotherapist}
        onSave={handleSavePhysiotherapist}
      />
    </>
  );
}


'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { procedures, type Procedure } from './data';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { ProcedureDialog } from '@/components/dashboard/procedure-dialog';
import { useToast } from "@/hooks/use-toast";
import { agreements } from '../agreements/data';
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function ProceduresPage() {
  const [procedureList, setProcedureList] = React.useState<Procedure[]>(procedures);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedProcedure, setSelectedProcedure] = React.useState<Procedure | null>(null);
  const { toast } = useToast();

  const handleOpenModalForCreate = () => {
    setSelectedProcedure(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (procedure: Procedure) => {
    setSelectedProcedure(procedure);
    setIsModalOpen(true);
  };
  
  const handleSaveProcedure = (data: Omit<Procedure, 'id' | 'agreementName'>) => {
    const agreement = agreements.find(a => a.id === data.agreementId);
    if (!agreement) return;

    if (selectedProcedure) {
      const updatedList = procedureList.map((p) =>
        p.id === selectedProcedure.id ? { ...p, ...data, agreementName: agreement.name } : p
      );
      setProcedureList(updatedList);
       toast({
        title: "Procedimento Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      const newProcedure: Procedure = {
        id: (procedureList.length + 1).toString(),
        ...data,
        agreementName: agreement.name
      };
      setProcedureList([newProcedure, ...procedureList]);
      toast({
        title: "Procedimento Adicionado",
        description: `${data.name} foi adicionado à sua lista.`,
      })
    }
    setIsModalOpen(false);
  };

  const handleDeleteProcedure = (procedureId: string) => {
    setProcedureList(procedureList.filter(p => p.id !== procedureId));
    toast({
        variant: "destructive",
        title: "Procedimento Excluído",
        description: "O procedimento foi removido da sua lista.",
    });
  };

  const columns: DataTableColumn<Procedure>[] = [
    {
      accessorKey: 'tussCode',
      header: 'Código TUSS',
      cell: (data) => <div className="font-mono">{data.tussCode}</div>,
    },
    {
      accessorKey: 'name',
      header: 'Nome do Procedimento',
      cell: (data) => <div className="font-medium">{data.name}</div>,
    },
    {
      accessorKey: 'agreementName',
      header: 'Convênio',
      cell: (data) => <div>{data.agreementName}</div>,
    },
    {
      accessorKey: 'price',
      header: 'Valor de Repasse',
      cell: (data) => <div>{data.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>,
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
                onClick={() => handleDeleteProcedure(data.id)}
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
            data={procedureList}
            searchKey="name"
            searchPlaceholder="Buscar procedimento por nome..."
            title="Procedimentos (TUSS)"
            description="Gerencie os procedimentos realizados na clínica."
        >
            <Button onClick={handleOpenModalForCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Procedimento
            </Button>
        </DataTable>
      </main>
      <ProcedureDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        procedure={selectedProcedure}
        onSave={handleSaveProcedure}
        agreements={agreements}
      />
    </>
  );
}

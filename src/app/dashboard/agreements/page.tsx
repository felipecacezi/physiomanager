
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { agreements, type Agreement } from './data';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { AgreementDialog } from '@/components/dashboard/agreement-dialog';
import { useToast } from "@/hooks/use-toast";
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function AgreementsPage() {
  const [agreementList, setAgreementList] = React.useState<Agreement[]>(agreements);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedAgreement, setSelectedAgreement] = React.useState<Agreement | null>(null);
  const { toast } = useToast();

  const handleOpenModalForCreate = () => {
    setSelectedAgreement(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (agreement: Agreement) => {
    setSelectedAgreement(agreement);
    setIsModalOpen(true);
  };
  
  const handleSaveAgreement = (data: Omit<Agreement, 'id'>) => {
    if (selectedAgreement) {
      const updatedList = agreementList.map((p) =>
        p.id === selectedAgreement.id ? { ...p, ...data } : p
      );
      setAgreementList(updatedList);
       toast({
        title: "Convênio Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      const newAgreement: Agreement = {
        id: (agreementList.length + 1).toString(),
        ...data,
      };
      setAgreementList([newAgreement, ...agreementList]);
      toast({
        title: "Convênio Adicionado",
        description: `${data.name} foi adicionado à sua lista de convênios.`,
      })
    }
    setIsModalOpen(false);
  };

  const handleDeleteAgreement = (agreementId: string) => {
    setAgreementList(agreementList.filter(p => p.id !== agreementId));
    toast({
        variant: "destructive",
        title: "Convênio Excluído",
        description: "O convênio foi removido da sua lista.",
    });
  };

  const columns: DataTableColumn<Agreement>[] = [
    {
      accessorKey: 'name',
      header: 'Nome',
      cell: (data) => <div className="font-medium">{data.name}</div>,
    },
    {
      accessorKey: 'ansRegister',
      header: 'Registro ANS',
      cell: (data) => <div>{data.ansRegister}</div>,
    },
    {
      accessorKey: 'contactName',
      header: 'Contato',
      cell: (data) => <div>{data.contactName}</div>,
    },
     {
      accessorKey: 'contactPhone',
      header: 'Telefone',
      cell: (data) => <div>{data.contactPhone}</div>,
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
                onClick={() => handleDeleteAgreement(data.id)}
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
          data={agreementList}
          searchKey="name"
          searchPlaceholder="Buscar convênio por nome..."
          title="Convênios"
          description="Gerencie os convênios da sua clínica."
        >
            <Button onClick={handleOpenModalForCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Convênio
            </Button>
        </DataTable>
      </main>
      <AgreementDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        agreement={selectedAgreement}
        onSave={handleSaveAgreement}
      />
    </>
  );
}

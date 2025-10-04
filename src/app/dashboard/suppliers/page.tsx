
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { suppliers, type Supplier } from './data';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { SupplierDialog } from '@/components/dashboard/supplier-dialog';
import { useToast } from "@/hooks/use-toast";
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function SuppliersPage() {
  const [supplierList, setSupplierList] = React.useState<Supplier[]>(suppliers);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedSupplier, setSelectedSupplier] = React.useState<Supplier | null>(null);
  const { toast } = useToast();

  const handleOpenModalForCreate = () => {
    setSelectedSupplier(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setIsModalOpen(true);
  };
  
  const handleSaveSupplier = (data: Omit<Supplier, 'id'>) => {
    if (selectedSupplier) {
      const updatedList = supplierList.map((p) =>
        p.id === selectedSupplier.id ? { ...p, ...data } : p
      );
      setSupplierList(updatedList);
       toast({
        title: "Fornecedor Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      const newSupplier: Supplier = {
        id: (supplierList.length + 1).toString(),
        ...data,
      };
      setSupplierList([newSupplier, ...supplierList]);
      toast({
        title: "Fornecedor Adicionado",
        description: `${data.name} foi adicionado à sua lista de fornecedores.`,
      })
    }
    setIsModalOpen(false);
  };

  const handleDeleteSupplier = (supplierId: string) => {
    setSupplierList(supplierList.filter(p => p.id !== supplierId));
    toast({
        variant: "destructive",
        title: "Fornecedor Excluído",
        description: "O fornecedor foi removido da sua lista.",
    });
  };

  const columns: DataTableColumn<Supplier>[] = [
    {
      accessorKey: 'name',
      header: 'Razão Social',
      cell: (data) => <div className="font-medium">{data.name}</div>,
    },
    {
      accessorKey: 'cnpj',
      header: 'CNPJ',
      cell: (data) => <div>{data.cnpj}</div>,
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
                onClick={() => handleDeleteSupplier(data.id)}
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
          data={supplierList}
          searchKey="name"
          searchPlaceholder="Buscar por nome ou razão social..."
          title="Fornecedores"
          description="Gerencie os fornecedores da sua clínica."
        >
            <Button onClick={handleOpenModalForCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Fornecedor
            </Button>
        </DataTable>
      </main>
      <SupplierDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        supplier={selectedSupplier}
        onSave={handleSaveSupplier}
      />
    </>
  );
}


'use client';

import * as React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"
import { initialPayables, initialReceivables, type Payable, type Receivable } from './data';
import { suppliers } from '../suppliers/data';
import { PayableDialog } from '@/components/dashboard/payable-dialog';
import { ReceivableDialog } from '@/components/dashboard/receivable-dialog';
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { patients } from '../patients/data';
import { procedures } from '../procedures/data';
import { ReceivableCreateDialog } from '@/components/dashboard/receivable-create-dialog';

export default function FinancialPage() {
  const [payables, setPayables] = React.useState<Payable[]>(initialPayables);
  const [receivables, setReceivables] = React.useState<Receivable[]>(initialReceivables);

  const [isPayableModalOpen, setIsPayableModalOpen] = React.useState(false);
  const [isReceivableModalOpen, setIsReceivableModalOpen] = React.useState(false);
  const [isReceivableCreateModalOpen, setIsReceivableCreateModalOpen] = React.useState(false);


  const [selectedPayable, setSelectedPayable] = React.useState<Payable | null>(null);
  const [selectedReceivable, setSelectedReceivable] = React.useState<Receivable | null>(null);

  const { toast } = useToast();

  // Payable Handlers
  const handleOpenPayableModalForCreate = () => {
    setSelectedPayable(null);
    setIsPayableModalOpen(true);
  };

  const handleOpenPayableModalForEdit = (payable: Payable) => {
    setSelectedPayable(payable);
    setIsPayableModalOpen(true);
  };
  
  const handleSavePayable = (data: Omit<Payable, 'id'>) => {
    if (selectedPayable) {
      const updatedList = payables.map((p) =>
        p.id === selectedPayable.id ? { ...p, ...data } : p
      );
      setPayables(updatedList);
       toast({ title: "Conta a Pagar Atualizada" });
    } else {
      const newPayable: Payable = { id: `p${payables.length + 1}`, ...data };
      setPayables([newPayable, ...payables]);
      toast({ title: "Conta a Pagar Adicionada" });
    }
    setIsPayableModalOpen(false);
  };

  const handleDeletePayable = (id: string) => {
    setPayables(payables.filter(p => p.id !== id));
    toast({ variant: "destructive", title: "Conta a Pagar Excluída" });
  };

  // Receivable Handlers
  const handleOpenReceivableModalForCreate = () => {
    setSelectedReceivable(null);
    setIsReceivableCreateModalOpen(true);
  };

  const handleOpenReceivableModalForEdit = (receivable: Receivable) => {
    setSelectedReceivable(receivable);
    setIsReceivableModalOpen(true);
  };

  const handleSaveReceivable = (data: Partial<Receivable>) => {
    if (selectedReceivable) {
        const updatedList = receivables.map((r) =>
            r.id === selectedReceivable.id ? { ...r, ...data } : r
        );
        setReceivables(updatedList);
        toast({ title: "Conta a Receber Atualizada" });
    }
    setIsReceivableModalOpen(false);
  };

  const handleCreateReceivable = (data: Omit<Receivable, 'id' | 'appointmentId'>) => {
    const newReceivable: Receivable = {
      id: `r${receivables.length + 1}`,
      appointmentId: `manual-${receivables.length + 1}`,
      ...data
    };
    setReceivables([newReceivable, ...receivables]);
    toast({ title: "Conta a Receber Adicionada" });
    setIsReceivableCreateModalOpen(false);
  };

  const receivableColumns: DataTableColumn<Receivable>[] = [
    {
        accessorKey: 'patientName',
        header: 'Paciente',
        cell: (data) => <div className="font-medium">{data.patientName}</div>
    },
    {
        accessorKey: 'agreementName',
        header: 'Convênio',
        cell: (data) => <div>{data.agreementName}</div>
    },
    {
        accessorKey: 'amount',
        header: 'Valor',
        cell: (data) => <div>{data.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
    },
    {
        accessorKey: (data) => data.paymentDate || '',
        header: 'Data Pagamento',
        cell: (data) => <div>{data.paymentDate ? new Date(data.paymentDate).toLocaleDateString('pt-BR') : '—'}</div>
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: (data) => (
            <Badge variant={data.status === 'received' ? 'default' : 'secondary'}>
                {data.status === 'received' ? 'Recebido' : 'Pendente'}
            </Badge>
        )
    },
    {
        accessorKey: (data) => data.id,
        header: <div className="text-right">Ações</div>,
        cell: (data) => (
            <div className="text-right">
                <Button variant="ghost" size="icon" onClick={() => handleOpenReceivableModalForEdit(data)}>
                    <Pencil className="h-4 w-4" />
                </Button>
            </div>
        )
    }
  ];

  const payableColumns: DataTableColumn<Payable>[] = [
    {
        accessorKey: 'supplierName',
        header: 'Fornecedor',
        cell: (data) => <div className="font-medium">{data.supplierName}</div>
    },
    {
        accessorKey: 'description',
        header: 'Descrição',
        cell: (data) => <div>{data.description}</div>
    },
    {
        accessorKey: 'amount',
        header: 'Valor',
        cell: (data) => <div>{data.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
    },
    {
        accessorKey: (data) => data.dueDate || '',
        header: 'Vencimento',
        cell: (data) => <div>{new Date(data.dueDate).toLocaleDateString('pt-BR')}</div>
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: (data) => (
            <Badge variant={data.status === 'paid' ? 'default' : 'destructive'}>
                {data.status === 'paid' ? 'Pago' : 'Pendente'}
            </Badge>
        )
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
                    <DropdownMenuItem onClick={() => handleOpenPayableModalForEdit(data)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={() => handleDeletePayable(data.id)}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir
                    </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        )
    }
  ];

  return (
    <>
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <Tabs defaultValue="receivables" className="flex flex-1 flex-col">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-2xl font-bold">Financeiro</h1>
                    <p className="text-muted-foreground">Gerencie suas contas a pagar e a receber.</p>
                </div>
                <TabsList>
                    <TabsTrigger value="receivables">Contas a Receber</TabsTrigger>
                    <TabsTrigger value="payables">Contas a Pagar</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="receivables" className="flex-1">
                <DataTable
                    columns={receivableColumns}
                    data={receivables}
                    searchKey="patientName"
                    searchPlaceholder="Buscar por paciente..."
                    title="Contas a Receber"
                    description="Visualize as entradas de atendimentos."
                >
                    <Button onClick={handleOpenReceivableModalForCreate}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Novo Recebimento
                    </Button>
                </DataTable>
            </TabsContent>
            <TabsContent value="payables" className="flex-1">
                <DataTable
                    columns={payableColumns}
                    data={payables}
                    searchKey="supplierName"
                    searchPlaceholder="Buscar por fornecedor..."
                    title="Contas a Pagar"
                    description="Gerencie os pagamentos para fornecedores."
                >
                    <Button onClick={handleOpenPayableModalForCreate}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Nova Despesa
                    </Button>
                </DataTable>
            </TabsContent>
        </Tabs>
      </main>
      <PayableDialog
        isOpen={isPayableModalOpen}
        onOpenChange={setIsPayableModalOpen}
        payable={selectedPayable}
        onSave={handleSavePayable}
        suppliers={suppliers}
      />
       <ReceivableDialog
        isOpen={isReceivableModalOpen}
        onOpenChange={setIsReceivableModalOpen}
        receivable={selectedReceivable}
        onSave={handleSaveReceivable}
      />
      <ReceivableCreateDialog
        isOpen={isReceivableCreateModalOpen}
        onOpenChange={setIsReceivableCreateModalOpen}
        onSave={handleCreateReceivable}
        patients={patients}
        procedures={procedures}
      />
    </>
  );
}

    
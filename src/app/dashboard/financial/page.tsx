
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationLink,
  PaginationEllipsis,
  PaginationNext,
} from '@/components/ui/pagination';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Pencil, Search, Trash2, PlusCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from "@/hooks/use-toast"
import { initialPayables, initialReceivables, type Payable, type Receivable } from './data';
import { suppliers } from '../suppliers/data';
import { PayableDialog } from '@/components/dashboard/payable-dialog';
import { ReceivableDialog } from '@/components/dashboard/receivable-dialog';

const ITEMS_PER_PAGE = 10;

export default function FinancialPage() {
  const [payables, setPayables] = React.useState<Payable[]>(initialPayables);
  const [receivables, setReceivables] = React.useState<Receivable[]>(initialReceivables);

  const [payableSearchQuery, setPayableSearchQuery] = React.useState('');
  const [receivableSearchQuery, setReceivableSearchQuery] = React.useState('');
  
  const [payableCurrentPage, setPayableCurrentPage] = React.useState(1);
  const [receivableCurrentPage, setReceivableCurrentPage] = React.useState(1);
  
  const [isPayableModalOpen, setIsPayableModalOpen] = React.useState(false);
  const [isReceivableModalOpen, setIsReceivableModalOpen] = React.useState(false);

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
      const newPayable: Payable = { id: (payables.length + 1).toString(), ...data };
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

  // Generic Pagination and Filtering Logic
  const createTableLogic = <T extends { [key: string]: any }>(
    data: T[],
    searchQuery: string,
    currentPage: number,
    searchKey: keyof T
  ) => {
    const filteredData = React.useMemo(() => {
      return data.filter((item) =>
        String(item[searchKey]).toLowerCase().includes(searchQuery.toLowerCase())
      );
    }, [data, searchQuery, searchKey]);

    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

    const paginatedData = React.useMemo(() => {
      const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
      return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredData, currentPage]);

    return { filteredData, totalPages, paginatedData };
  };
  
  const getPaginationItems = (totalPages: number, currentPage: number) => {
    const items: (number | 'ellipsis')[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) items.push(i);
    } else {
      items.push(1);
      if (currentPage > 3) items.push('ellipsis');
      if (currentPage > 2) items.push(currentPage - 1);
      if (currentPage > 1 && currentPage < totalPages) items.push(currentPage);
      if (currentPage < totalPages - 1) items.push(currentPage + 1);
      if (currentPage < totalPages - 2) items.push('ellipsis');
      items.push(totalPages);
    }
    // Remove duplicate ellipsis and fill gaps
    const uniqueItems: (number | 'ellipsis')[] = [];
    let lastItem: (number | 'ellipsis') | null = null;
    for (const item of items) {
        if (item === 'ellipsis' && lastItem === 'ellipsis') continue;
        if (
            typeof item === 'number' && typeof lastItem === 'number' &&
            item - lastItem > 1
        ) {
            for(let i = lastItem + 1; i < item; i++) {
                if(!uniqueItems.includes(i)) uniqueItems.push(i);
            }
        }
        if(!uniqueItems.includes(item)) uniqueItems.push(item);
        lastItem = item;
    }
    return uniqueItems;
  };

  const { paginatedData: paginatedPayables, totalPages: totalPayablePages } = createTableLogic(payables, payableSearchQuery, payableCurrentPage, 'supplierName');
  const { paginatedData: paginatedReceivables, totalPages: totalReceivablePages } = createTableLogic(receivables, receivableSearchQuery, receivableCurrentPage, 'patientName');


  const renderPagination = (totalPages: number, currentPage: number, onPageChange: (page: number) => void) => (
    totalPages > 1 && (
      <div className="p-4 border-t">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => { e.preventDefault(); onPageChange(Math.max(1, currentPage - 1)); }}
                aria-disabled={currentPage === 1}
                className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
            {getPaginationItems(totalPages, currentPage).map((item, index) => (
              <PaginationItem key={index}>
                {item === 'ellipsis' ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    href="#"
                    onClick={(e) => { e.preventDefault(); onPageChange(item as number); }}
                    isActive={currentPage === item}
                  >
                    {item}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => { e.preventDefault(); onPageChange(Math.min(totalPages, currentPage + 1)); }}
                aria-disabled={currentPage === totalPages}
                className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    )
  );

  return (
    <>
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <Tabs defaultValue="receivables" className='flex flex-col flex-1'>
            <div className="flex items-center justify-between">
                <TabsList>
                    <TabsTrigger value="receivables">Contas a Receber</TabsTrigger>
                    <TabsTrigger value="payables">Contas a Pagar</TabsTrigger>
                </TabsList>
                 <Button onClick={handleOpenPayableModalForCreate}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Nova Despesa
                </Button>
            </div>
            <TabsContent value="receivables" className='flex-1 flex flex-col mt-4'>
                <Card className='flex flex-1 flex-col'>
                    <CardHeader>
                        <CardTitle>Contas a Receber</CardTitle>
                        <CardDescription>Visualize as entradas de atendimentos.</CardDescription>
                        <div className="relative pt-2">
                           <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                           <Input
                               type="search"
                               placeholder="Buscar por paciente..."
                               className="pl-8 sm:w-[300px]"
                               value={receivableSearchQuery}
                               onChange={(e) => {
                                   setReceivableSearchQuery(e.target.value);
                                   setReceivableCurrentPage(1);
                               }}
                           />
                       </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col p-0">
                        <ScrollArea className='flex-1'>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Paciente</TableHead>
                                        <TableHead>Convênio</TableHead>
                                        <TableHead>Valor</TableHead>
                                        <TableHead>Data Pagamento</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Ações</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {paginatedReceivables.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-medium">{item.patientName}</TableCell>
                                            <TableCell>{item.agreementName}</TableCell>
                                            <TableCell>{item.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</TableCell>
                                            <TableCell>{item.paymentDate ? new Date(item.paymentDate).toLocaleDateString('pt-BR') : '—'}</TableCell>
                                            <TableCell>
                                                <Badge variant={item.status === 'received' ? 'default' : 'secondary'}>
                                                    {item.status === 'received' ? 'Recebido' : 'Pendente'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenReceivableModalForEdit(item)}>
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </ScrollArea>
                        {renderPagination(totalReceivablePages, receivableCurrentPage, setReceivableCurrentPage)}
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="payables" className='flex-1 flex flex-col mt-4'>
                 <Card className='flex flex-1 flex-col'>
                    <CardHeader>
                        <CardTitle>Contas a Pagar</CardTitle>
                        <CardDescription>Gerencie os pagamentos para fornecedores.</CardDescription>
                         <div className="relative pt-2">
                           <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                           <Input
                               type="search"
                               placeholder="Buscar por fornecedor..."
                               className="pl-8 sm:w-[300px]"
                               value={payableSearchQuery}
                               onChange={(e) => {
                                   setPayableSearchQuery(e.target.value);
                                   setPayableCurrentPage(1);
                               }}
                           />
                       </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col p-0">
                        <ScrollArea className='flex-1'>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Fornecedor</TableHead>
                                        <TableHead>Descrição</TableHead>
                                        <TableHead>Valor</TableHead>
                                        <TableHead>Vencimento</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Ações</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {paginatedPayables.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-medium">{item.supplierName}</TableCell>
                                            <TableCell>{item.description}</TableCell>
                                            <TableCell>{item.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</TableCell>
                                            <TableCell>{new Date(item.dueDate).toLocaleDateString('pt-BR')}</TableCell>
                                            <TableCell>
                                                <Badge variant={item.status === 'paid' ? 'default' : 'destructive'}>
                                                    {item.status === 'paid' ? 'Pago' : 'Pendente'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                 <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Abrir menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                                    <DropdownMenuItem onClick={() => handleOpenPayableModalForEdit(item)}>
                                                        <Pencil className="mr-2 h-4 w-4" />
                                                        Editar
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive focus:text-destructive"
                                                        onClick={() => handleDeletePayable(item.id)}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Excluir
                                                    </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </ScrollArea>
                        {renderPagination(totalPayablePages, payableCurrentPage, setPayableCurrentPage)}
                    </CardContent>
                </Card>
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
    </>
  );
}

    
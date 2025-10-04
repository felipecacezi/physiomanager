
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
import { procedures, type Procedure } from './data';
import { MoreHorizontal, Pencil, Search, Trash2, PlusCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ProcedureDialog } from '@/components/dashboard/procedure-dialog';
import { useToast } from "@/hooks/use-toast";
import { agreements } from '../agreements/data';

const ITEMS_PER_PAGE = 10;

export default function ProceduresPage() {
  const [procedureList, setProcedureList] = React.useState<Procedure[]>(procedures);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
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
    if (!agreement) return; // Should not happen

    if (selectedProcedure) {
      // Edit existing procedure
      const updatedList = procedureList.map((p) =>
        p.id === selectedProcedure.id ? { ...p, ...data, agreementName: agreement.name } : p
      );
      setProcedureList(updatedList);
       toast({
        title: "Procedimento Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      // Add new procedure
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


  const filteredProcedures = React.useMemo(() => {
    return procedureList.filter((procedure) =>
      procedure.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [procedureList, searchQuery]);

  const totalPages = Math.ceil(filteredProcedures.length / ITEMS_PER_PAGE);

  const paginatedProcedures = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredProcedures.slice(startIndex, endIndex);
  }, [filteredProcedures, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getPaginationItems = () => {
    const items: (number | 'ellipsis')[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(i);
      }
    } else {
      items.push(1);
      if (currentPage > 3) {
        items.push('ellipsis');
      }
      if (currentPage > 2) {
        items.push(currentPage - 1);
      }
      if (currentPage !== 1 && currentPage !== totalPages) {
        items.push(currentPage);
      }
      if (currentPage < totalPages - 1) {
        items.push(currentPage + 1);
      }
      if (currentPage < totalPages - 2) {
        items.push('ellipsis');
      }
      items.push(totalPages);
    }

    const uniqueItems: (number | 'ellipsis')[] = [];
    let lastItem: (number | 'ellipsis') | null = null;
    for (const item of items) {
      if (item === 'ellipsis' && lastItem === 'ellipsis') continue;
      if (
        typeof item === 'number' &&
        typeof lastItem === 'number' &&
        item - lastItem < 2 &&
        item !== lastItem + 1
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

  return (
    <>
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <div className="flex-1 flex flex-col">
          <Card className="flex flex-1 flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Procedimentos (TUSS)</CardTitle>
                <CardDescription>
                  Gerencie os procedimentos realizados na clínica.
                </CardDescription>
              </div>
              <div className='flex items-center gap-2'>
                 <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Buscar procedimento por nome..."
                        className="pl-8 sm:w-[300px]"
                        value={searchQuery}
                        onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                        }}
                    />
                </div>
                <Button onClick={handleOpenModalForCreate}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Adicionar Procedimento
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
              <ScrollArea className="flex-1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Código TUSS</TableHead>
                      <TableHead>Nome do Procedimento</TableHead>
                      <TableHead>Convênio</TableHead>
                      <TableHead>Valor de Repasse</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedProcedures.map((procedure: Procedure) => (
                      <TableRow key={procedure.id}>
                        <TableCell className="font-mono">{procedure.tussCode}</TableCell>
                        <TableCell className="font-medium">{procedure.name}</TableCell>
                        <TableCell>{procedure.agreementName}</TableCell>
                        <TableCell>
                          {procedure.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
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
                              <DropdownMenuItem
                                onClick={() => handleOpenModalForEdit(procedure)}
                              >
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => handleDeleteProcedure(procedure.id)}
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
              {totalPages > 1 && (
                <div className="p-4 border-t">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(Math.max(1, currentPage - 1));
                          }}
                          aria-disabled={currentPage === 1}
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                        />
                      </PaginationItem>

                      {getPaginationItems().map((item, index) => (
                        <PaginationItem key={index}>
                          {item === 'ellipsis' ? (
                            <PaginationEllipsis />
                          ) : (
                            <PaginationLink
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePageChange(item as number);
                              }}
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
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(
                              Math.min(totalPages, currentPage + 1)
                            );
                          }}
                          aria-disabled={currentPage === totalPages}
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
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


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
import { Badge } from '@/components/ui/badge';
import { agreements, type Agreement } from './data';
import { MoreHorizontal, Pencil, Search, Trash2, PlusCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AgreementDialog } from '@/components/dashboard/agreement-dialog';
import { useToast } from "@/hooks/use-toast"

const ITEMS_PER_PAGE = 10;

export default function AgreementsPage() {
  const [agreementList, setAgreementList] = React.useState<Agreement[]>(agreements);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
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
      // Edit existing agreement
      const updatedList = agreementList.map((p) =>
        p.id === selectedAgreement.id ? { ...p, ...data } : p
      );
      setAgreementList(updatedList);
       toast({
        title: "Convênio Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      // Add new agreement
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


  const filteredAgreements = React.useMemo(() => {
    return agreementList.filter((agreement) =>
      agreement.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [agreementList, searchQuery]);

  const totalPages = Math.ceil(filteredAgreements.length / ITEMS_PER_PAGE);

  const paginatedAgreements = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredAgreements.slice(startIndex, endIndex);
  }, [filteredAgreements, currentPage]);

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
                <CardTitle>Convênios</CardTitle>
                <CardDescription>
                  Gerencie os convênios da sua clínica.
                </CardDescription>
              </div>
              <div className='flex items-center gap-2'>
                 <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Buscar convênio por nome..."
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
                  Adicionar Convênio
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
              <ScrollArea className="flex-1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Registro ANS</TableHead>
                      <TableHead>Contato</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedAgreements.map((agreement: Agreement) => (
                      <TableRow key={agreement.id}>
                        <TableCell className="font-medium">{agreement.name}</TableCell>
                        <TableCell>{agreement.ansRegister}</TableCell>
                        <TableCell>{agreement.contactName}</TableCell>
                        <TableCell>{agreement.contactPhone}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              agreement.status === 'active'
                                ? 'default'
                                : 'destructive'
                            }
                          >
                            {agreement.status === 'active' ? 'Ativo' : 'Inativo'}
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
                              <DropdownMenuItem
                                onClick={() => handleOpenModalForEdit(agreement)}
                              >
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => handleDeleteAgreement(agreement.id)}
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
      <AgreementDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        agreement={selectedAgreement}
        onSave={handleSaveAgreement}
      />
    </>
  );
}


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
import { physiotherapists, type Physiotherapist } from './data';
import { MoreHorizontal, Pencil, Search, Trash2, PlusCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from "@/hooks/use-toast"
import { PhysiotherapistDialog } from '@/components/dashboard/physiotherapist-dialog';

const ITEMS_PER_PAGE = 10;

type PhysiotherapistFormData = Omit<Physiotherapist, 'id'> & { password?: string };

export default function PhysiotherapistsPage() {
  const [physiotherapistList, setPhysiotherapistList] = React.useState<Physiotherapist[]>(physiotherapists);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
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
      // Edit existing physiotherapist
      const updatedList = physiotherapistList.map((p) =>
        p.id === selectedPhysiotherapist.id ? { ...p, ...physioData } : p
      );
      setPhysiotherapistList(updatedList);
       toast({
        title: "Fisioterapeuta Atualizado",
        description: `Os dados de ${data.name} foram atualizados.`,
      })
    } else {
      // Add new physiotherapist
      const newPhysiotherapist: Physiotherapist = {
        id: (physiotherapistList.length + 1).toString(),
        ...physioData,
      };
      setPhysiotherapistList([newPhysiotherapist, ...physiotherapistList]);
      toast({
        title: "Fisioterapeuta Adicionado",
        description: `${data.name} foi adicionado à sua lista.`,
      })
    }
    // Here you would handle the password, e.g., send it to your backend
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


  const filteredPhysiotherapists = React.useMemo(() => {
    return physiotherapistList.filter((physiotherapist) =>
      physiotherapist.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [physiotherapistList, searchQuery]);

  const totalPages = Math.ceil(filteredPhysiotherapists.length / ITEMS_PER_PAGE);

  const paginatedPhysiotherapists = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredPhysiotherapists.slice(startIndex, endIndex);
  }, [filteredPhysiotherapists, currentPage]);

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
                <CardTitle>Fisioterapeutas</CardTitle>
                <CardDescription>
                  Gerencie os fisioterapeutas da sua clínica.
                </CardDescription>
              </div>
              <div className='flex items-center gap-2'>
                 <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Buscar por nome..."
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
                  Adicionar Fisioterapeuta
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
              <ScrollArea className="flex-1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>CREFITO</TableHead>
                      <TableHead>Comissão</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedPhysiotherapists.map((physio: Physiotherapist) => (
                      <TableRow key={physio.id}>
                        <TableCell className="font-medium">{physio.name}</TableCell>
                        <TableCell>{physio.email}</TableCell>
                        <TableCell>{physio.crefito}</TableCell>
                        <TableCell>{physio.commission}%</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              physio.status === 'active'
                                ? 'default'
                                : 'destructive'
                            }
                          >
                            {physio.status === 'active' ? 'Ativo' : 'Inativo'}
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
                                onClick={() => handleOpenModalForEdit(physio)}
                              >
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => handleDeletePhysiotherapist(physio.id)}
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
      <PhysiotherapistDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        physiotherapist={selectedPhysiotherapist}
        onSave={handleSavePhysiotherapist}
      />
    </>
  );
}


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
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { suppliers } from '../suppliers/data';
import { agreements } from '../agreements/data';

type Contact = {
  name: string;
  phone: string;
  email: string;
  type: 'Paciente' | 'Fisioterapeuta' | 'Fornecedor' | 'Convênio';
};

const ITEMS_PER_PAGE = 15;

export default function PhonebookPage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);

  const allContacts = React.useMemo<Contact[]>(() => {
    const patientContacts: Contact[] = patients.map(p => ({
      name: p.name,
      phone: p.phone,
      email: p.email,
      type: 'Paciente',
    }));

    const physioContacts: Contact[] = physiotherapists.map(p => ({
      name: p.name,
      phone: 'N/A', // Assuming physios don't have a phone number in the data structure
      email: p.email,
      type: 'Fisioterapeuta',
    }));

    const supplierContacts: Contact[] = suppliers.map(s => ({
      name: s.contactName, // Using contact name for suppliers
      phone: s.contactPhone,
      email: s.contactEmail,
      type: 'Fornecedor',
    }));

    const agreementContacts: Contact[] = agreements.map(a => ({
      name: a.contactName, // Using contact name for agreements
      phone: a.contactPhone,
      email: a.contactEmail,
      type: 'Convênio',
    }));

    return [...patientContacts, ...physioContacts, ...supplierContacts, ...agreementContacts].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const filteredContacts = React.useMemo(() => {
    return allContacts.filter((contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allContacts, searchQuery]);

  const totalPages = Math.ceil(filteredContacts.length / ITEMS_PER_PAGE);

  const paginatedContacts = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredContacts.slice(startIndex, endIndex);
  }, [filteredContacts, currentPage]);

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
                <CardTitle>Lista Telefônica</CardTitle>
                <CardDescription>
                  Acesse os contatos da sua clínica.
                </CardDescription>
              </div>
              <div className='flex items-center gap-2'>
                 <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Buscar por nome ou tipo..."
                        className="pl-8 sm:w-[300px]"
                        value={searchQuery}
                        onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                        }}
                    />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
              <ScrollArea className="flex-1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Tipo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedContacts.map((contact, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{contact.name}</TableCell>
                        <TableCell>{contact.email}</TableCell>
                        <TableCell>{contact.phone}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{contact.type}</Badge>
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
    </>
  );
}

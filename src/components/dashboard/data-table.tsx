
'use client';

import * as React from 'react';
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
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';

export interface DataTableColumn<T> {
  accessorKey: keyof T | ((data: T) => React.ReactNode);
  header: React.ReactNode;
  cell: (data: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  searchKey: keyof T;
  searchPlaceholder: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

const ITEMS_PER_PAGE = 5;

export function DataTable<T>({
  columns,
  data,
  searchKey,
  searchPlaceholder,
  title,
  description,
  children
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);

  const filteredData = React.useMemo(() => {
    if (!searchQuery) return data;
    return data.filter((item) => {
        const value = item[searchKey];
        return typeof value === 'string' && value.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [data, searchQuery, searchKey]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getPaginationItems = () => {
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
    const uniqueItems: (number | 'ellipsis')[] = [];
    let lastItem: (number | 'ellipsis') | null = null;
    for (const item of items) {
        if (item === 'ellipsis' && lastItem === 'ellipsis') continue;
        if (
            typeof item === 'number' && typeof lastItem === 'number' &&
            item - lastItem > 1 &&
            !items.slice(index-2, index+2).includes(item-1) && 
            !items.slice(index-2, index+2).includes(item+1)
        ) {
             uniqueItems.push('ellipsis');
        }
        if(!uniqueItems.includes(item)) uniqueItems.push(item);
        lastItem = item;
    }
    
    // Final cleanup of ellipses
    const cleanedItems: (number | 'ellipsis')[] = [];
    for(let i=0; i<uniqueItems.length; i++) {
        if(uniqueItems[i] === 'ellipsis' && uniqueItems[i-1] === 'ellipsis') continue;
        if(
            i > 1 && 
            uniqueItems[i-1] === 'ellipsis' && 
            typeof uniqueItems[i] === 'number' &&
            typeof uniqueItems[i-2] === 'number' &&
            uniqueItems[i] === uniqueItems[i-2]! + 2
        ) {
            cleanedItems.splice(cleanedItems.length - 1, 1, uniqueItems[i-2]! + 1);
        }
        cleanedItems.push(uniqueItems[i]);
    }


    return cleanedItems.filter((item, index, self) => 
      item !== 'ellipsis' || (item === 'ellipsis' && self[index - 1] !== 'ellipsis')
    );
  };

  return (
    <Card className="flex flex-1 flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <div className='flex items-center gap-2'>
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder={searchPlaceholder}
                    className="pl-8 sm:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                    }}
                />
            </div>
            {children}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-0">
        <ScrollArea className="flex-1">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column, index) => (
                  <TableHead key={index}>{column.header}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((item, rowIndex) => (
                <TableRow key={rowIndex}>
                  {columns.map((column, colIndex) => (
                    <TableCell key={colIndex}>{column.cell(item)}</TableCell>
                  ))}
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
                    onClick={(e) => { e.preventDefault(); handlePageChange(Math.max(1, currentPage - 1)); }}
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
                        onClick={(e) => { e.preventDefault(); handlePageChange(item as number); }}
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
                    onClick={(e) => { e.preventDefault(); handlePageChange(Math.min(totalPages, currentPage + 1)); }}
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
  );
}


'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { rooms, type Room } from './data';
import { MoreHorizontal, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { RoomDialog } from '@/components/dashboard/room-dialog';
import { useToast } from "@/hooks/use-toast";
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function RoomsPage() {
  const [roomList, setRoomList] = React.useState<Room[]>(rooms);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedRoom, setSelectedRoom] = React.useState<Room | null>(null);
  const { toast } = useToast();

  const handleOpenModalForCreate = () => {
    setSelectedRoom(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };
  
  const handleSaveRoom = (data: Omit<Room, 'id'>) => {
    if (selectedRoom) {
      const updatedList = roomList.map((p) =>
        p.id === selectedRoom.id ? { ...p, ...data } : p
      );
      setRoomList(updatedList);
       toast({
        title: "Sala Atualizada",
        description: `Os dados da sala ${data.name} foram atualizados.`,
      })
    } else {
      const newRoom: Room = {
        id: (roomList.length + 1).toString(),
        ...data,
      };
      setRoomList([newRoom, ...roomList]);
      toast({
        title: "Sala Adicionada",
        description: `A sala ${data.name} foi adicionada à sua lista de salas.`,
      })
    }
    setIsModalOpen(false);
  };

  const handleDeleteRoom = (roomId: string) => {
    setRoomList(roomList.filter(p => p.id !== roomId));
    toast({
        variant: "destructive",
        title: "Sala Excluída",
        description: "A sala foi removida da sua lista.",
    });
  };

  const columns: DataTableColumn<Room>[] = [
    {
      accessorKey: 'name',
      header: 'Nome',
      cell: (data) => <div className="font-medium">{data.name}</div>,
    },
    {
      accessorKey: 'description',
      header: 'Descrição',
      cell: (data) => <div className="text-muted-foreground">{data.description}</div>,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (data) => (
        <Badge variant={data.status === 'active' ? 'default' : 'destructive'}>
          {data.status === 'active' ? 'Ativa' : 'Inativa'}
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
                onClick={() => handleDeleteRoom(data.id)}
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
          data={roomList}
          searchKey="name"
          searchPlaceholder="Buscar sala por nome..."
          title="Salas de Atendimento"
          description="Gerencie as salas e consultórios da sua clínica."
        >
            <Button onClick={handleOpenModalForCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Sala
            </Button>
        </DataTable>
      </main>
      <RoomDialog 
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        room={selectedRoom}
        onSave={handleSaveRoom}
      />
    </>
  );
}

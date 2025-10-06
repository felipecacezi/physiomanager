
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { RoomForm } from './room-form';
import type { Room } from '@/app/dashboard/rooms/data';

interface RoomDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  room: Room | null;
  onSave: (data: Omit<Room, 'id'>) => void;
}

export function RoomDialog({ isOpen, onOpenChange, room, onSave }: RoomDialogProps) {
  const handleSubmit = (data: Omit<Room, 'id'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{room ? 'Editar Sala' : 'Adicionar Nova Sala'}</DialogTitle>
          <DialogDescription>
            {room
              ? 'Altere os dados da sala abaixo.'
              : 'Preencha os dados para cadastrar uma nova sala.'}
          </DialogDescription>
        </DialogHeader>
        <RoomForm onSubmit={handleSubmit} room={room} />
      </DialogContent>
    </Dialog>
  );
}

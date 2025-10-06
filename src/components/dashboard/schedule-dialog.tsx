
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScheduleForm } from './schedule-form';
import type { Appointment } from '@/app/dashboard/schedule/data';
import type { Patient } from '@/app/dashboard/patients/data';
import type { Physiotherapist } from '@/app/dashboard/physiotherapists/data';
import type { Procedure } from '@/app/dashboard/procedures/data';
import type { Room } from '@/app/dashboard/rooms/data';

interface ScheduleDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  appointment: Appointment | null;
  onSave: (data: Omit<Appointment, 'id'>) => void;
  onDelete: (id: string) => void;
  patients: Patient[];
  physiotherapists: Physiotherapist[];
  procedures: Procedure[];
  rooms: Room[];
}

export function ScheduleDialog({ 
    isOpen, 
    onOpenChange, 
    appointment, 
    onSave, 
    onDelete,
    patients,
    physiotherapists,
    procedures,
    rooms,
}: ScheduleDialogProps) {
  
  const handleFormSubmit = (data: Omit<Appointment, 'id'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{appointment ? 'Editar Agendamento' : 'Novo Agendamento'}</DialogTitle>
          <DialogDescription>
            {appointment
              ? 'Altere os dados do agendamento abaixo.'
              : 'Preencha os dados para criar um novo agendamento.'}
          </DialogDescription>
        </DialogHeader>
        <ScheduleForm 
            onSubmit={handleFormSubmit} 
            appointment={appointment}
            patients={patients}
            physiotherapists={physiotherapists}
            procedures={procedures}
            rooms={rooms}
        >
            <DialogFooter className="pt-4">
                {appointment && (
                     <Button 
                        type="button" 
                        variant="destructive"
                        onClick={() => onDelete(appointment.id)}
                        className="mr-auto"
                    >
                        Excluir
                    </Button>
                )}
                <Button type="submit" form="schedule-form">
                    {appointment ? 'Salvar Alterações' : 'Criar Agendamento'}
                </Button>
            </DialogFooter>
        </ScheduleForm>
      </DialogContent>
    </Dialog>
  );
}

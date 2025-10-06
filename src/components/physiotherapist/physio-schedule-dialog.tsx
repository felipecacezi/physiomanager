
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
import { PhysioScheduleForm } from './physio-schedule-form';
import type { Appointment } from '@/app/dashboard/schedule/data';

interface PhysioScheduleDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  appointment: Appointment | null;
  onSave: (data: Partial<Omit<Appointment, 'id'>>) => void;
}

export function PhysioScheduleDialog({ 
    isOpen, 
    onOpenChange, 
    appointment, 
    onSave,
}: PhysioScheduleDialogProps) {
  
  const handleFormSubmit = (data: Partial<Omit<Appointment, 'id'>>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Atualizar Status do Agendamento</DialogTitle>
          <DialogDescription>
            Marque o atendimento como realizado ou cancelado.
          </DialogDescription>
        </DialogHeader>
        <PhysioScheduleForm 
            onSubmit={handleFormSubmit} 
            appointment={appointment}
        >
            <DialogFooter className="pt-4">
                <Button type="submit" form="physio-schedule-form">
                    Salvar Alterações
                </Button>
            </DialogFooter>
        </PhysioScheduleForm>
      </DialogContent>
    </Dialog>
  );
}

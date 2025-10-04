
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ReceivableCreateForm } from './receivable-create-form';
import type { Receivable } from '@/app/dashboard/financial/data';
import type { Patient } from '@/app/dashboard/patients/data';
import type { Procedure } from '@/app/dashboard/procedures/data';

interface ReceivableCreateDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (data: Omit<Receivable, 'id' | 'appointmentId'>) => void;
  patients: Patient[];
  procedures: Procedure[];
}

export function ReceivableCreateDialog({ 
    isOpen, 
    onOpenChange, 
    onSave,
    patients,
    procedures
}: ReceivableCreateDialogProps) {
  
  const handleSubmit = (data: Omit<Receivable, 'id' | 'appointmentId'>) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Novo Recebimento</DialogTitle>
          <DialogDescription>
            Preencha os dados para lançar uma nova conta a receber.
          </DialogDescription>
        </DialogHeader>
        <ReceivableCreateForm 
            onSubmit={handleSubmit}
            patients={patients}
            procedures={procedures}
        />
      </DialogContent>
    </Dialog>
  );
}

    
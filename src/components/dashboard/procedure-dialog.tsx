
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ProcedureForm } from './procedure-form';
import type { Procedure } from '@/app/dashboard/procedures/data';
import type { Agreement } from '@/app/dashboard/agreements/data';

interface ProcedureDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  procedure: Procedure | null;
  onSave: (data: Omit<Procedure, 'id' | 'agreementName'>) => void;
  agreements: Agreement[];
}

export function ProcedureDialog({ isOpen, onOpenChange, procedure, onSave, agreements }: ProcedureDialogProps) {
  const handleSubmit = (data: Omit<Procedure, 'id' | 'agreementName'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{procedure ? 'Editar Procedimento' : 'Adicionar Novo Procedimento'}</DialogTitle>
          <DialogDescription>
            {procedure
              ? 'Altere os dados do procedimento abaixo.'
              : 'Preencha os dados para cadastrar um novo procedimento.'}
          </DialogDescription>
        </DialogHeader>
        <ProcedureForm onSubmit={handleSubmit} procedure={procedure} agreements={agreements} />
      </DialogContent>
    </Dialog>
  );
}

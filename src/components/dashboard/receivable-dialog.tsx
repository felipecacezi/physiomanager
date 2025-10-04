
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ReceivableForm } from './receivable-form';
import type { Receivable } from '@/app/dashboard/financial/data';

interface ReceivableDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  receivable: Receivable | null;
  onSave: (data: Partial<Receivable>) => void;
}

export function ReceivableDialog({ isOpen, onOpenChange, receivable, onSave }: ReceivableDialogProps) {
  const handleSubmit = (data: Partial<Receivable>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Editar Conta a Receber</DialogTitle>
          <DialogDescription>
            Altere o status e a data de pagamento da receita.
          </DialogDescription>
        </DialogHeader>
        <ReceivableForm onSubmit={handleSubmit} receivable={receivable} />
      </DialogContent>
    </Dialog>
  );
}

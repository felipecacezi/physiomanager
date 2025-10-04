
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { PayableForm } from './payable-form';
import type { Payable } from '@/app/dashboard/financial/data';
import type { Supplier } from '@/app/dashboard/suppliers/data';

interface PayableDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  payable: Payable | null;
  onSave: (data: Omit<Payable, 'id'>) => void;
  suppliers: Supplier[];
}

export function PayableDialog({ isOpen, onOpenChange, payable, onSave, suppliers }: PayableDialogProps) {
  const handleSubmit = (data: Omit<Payable, 'id'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{payable ? 'Editar Conta a Pagar' : 'Adicionar Conta a Pagar'}</DialogTitle>
          <DialogDescription>
            {payable
              ? 'Altere os dados da despesa abaixo.'
              : 'Preencha os dados para cadastrar uma nova despesa.'}
          </DialogDescription>
        </DialogHeader>
        <PayableForm onSubmit={handleSubmit} payable={payable} suppliers={suppliers} />
      </DialogContent>
    </Dialog>
  );
}

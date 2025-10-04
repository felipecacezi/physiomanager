
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { AgreementForm } from './agreement-form';
import type { Agreement } from '@/app/dashboard/agreements/data';

interface AgreementDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  agreement: Agreement | null;
  onSave: (data: Omit<Agreement, 'id'>) => void;
}

export function AgreementDialog({ isOpen, onOpenChange, agreement, onSave }: AgreementDialogProps) {
  const handleSubmit = (data: Omit<Agreement, 'id'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{agreement ? 'Editar Convênio' : 'Adicionar Novo Convênio'}</DialogTitle>
          <DialogDescription>
            {agreement
              ? 'Altere os dados do convênio abaixo.'
              : 'Preencha os dados para cadastrar um novo convênio.'}
          </DialogDescription>
        </DialogHeader>
        <AgreementForm onSubmit={handleSubmit} agreement={agreement} />
      </DialogContent>
    </Dialog>
  );
}

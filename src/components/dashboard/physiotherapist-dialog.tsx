
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { PhysiotherapistForm } from './physiotherapist-form';
import type { Physiotherapist } from '@/app/dashboard/physiotherapists/data';

type PhysiotherapistFormData = Omit<Physiotherapist, 'id'> & { password?: string };

interface PhysiotherapistDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  physiotherapist: Physiotherapist | null;
  onSave: (data: PhysiotherapistFormData) => void;
}

export function PhysiotherapistDialog({ isOpen, onOpenChange, physiotherapist, onSave }: PhysiotherapistDialogProps) {
  const handleSubmit = (data: PhysiotherapistFormData) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{physiotherapist ? 'Editar Fisioterapeuta' : 'Adicionar Fisioterapeuta'}</DialogTitle>
          <DialogDescription>
            {physiotherapist
              ? 'Altere os dados do fisioterapeuta abaixo.'
              : 'Preencha os dados para cadastrar um novo fisioterapeuta.'}
          </DialogDescription>
        </DialogHeader>
        <PhysiotherapistForm onSubmit={handleSubmit} physiotherapist={physiotherapist} />
      </DialogContent>
    </Dialog>
  );
}

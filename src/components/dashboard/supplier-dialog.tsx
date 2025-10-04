
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { SupplierForm } from './supplier-form';
import type { Supplier } from '@/app/dashboard/suppliers/data';

interface SupplierDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  supplier: Supplier | null;
  onSave: (data: Omit<Supplier, 'id'>) => void;
}

export function SupplierDialog({ isOpen, onOpenChange, supplier, onSave }: SupplierDialogProps) {
  const handleSubmit = (data: Omit<Supplier, 'id'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{supplier ? 'Editar Fornecedor' : 'Adicionar Novo Fornecedor'}</DialogTitle>
          <DialogDescription>
            {supplier
              ? 'Altere os dados do fornecedor abaixo.'
              : 'Preencha os dados para cadastrar um novo fornecedor.'}
          </DialogDescription>
        </DialogHeader>
        <SupplierForm onSubmit={handleSubmit} supplier={supplier} />
      </DialogContent>
    </Dialog>
  );
}

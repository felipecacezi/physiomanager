
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { PatientForm } from './patient-form';
import type { Patient } from '@/app/dashboard/patients/data';

interface PatientDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  patient: Patient | null;
  onSave: (data: Omit<Patient, 'id' | 'lastAppointment'>) => void;
}

export function PatientDialog({ isOpen, onOpenChange, patient, onSave }: PatientDialogProps) {
  const handleSubmit = (data: Omit<Patient, 'id' | 'lastAppointment'>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{patient ? 'Editar Paciente' : 'Adicionar Novo Paciente'}</DialogTitle>
          <DialogDescription>
            {patient
              ? 'Altere os dados do paciente abaixo.'
              : 'Preencha os dados para cadastrar um novo paciente.'}
          </DialogDescription>
        </DialogHeader>
        <PatientForm onSubmit={handleSubmit} patient={patient} />
      </DialogContent>
    </Dialog>
  );
}

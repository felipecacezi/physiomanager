
import { addDays, subDays } from 'date-fns';
import { suppliers } from '../suppliers/data';
import { appointments } from '../schedule/data';
import { procedures } from '../procedures/data';

export type Payable = {
  id: string;
  supplierId: string;
  supplierName: string;
  description: string;
  amount: number;
  dueDate: string;
  paymentDate?: string;
  status: 'pending' | 'paid';
};

export type Receivable = {
  id: string;
  appointmentId: string;
  patientName: string;
  agreementName: string;
  amount: number;
  paymentDate?: string;
  status: 'pending' | 'received';
};

const today = new Date();

// Mock Payables
const generatedPayables: Payable[] = suppliers.flatMap((supplier, index) => {
  const payable1: Payable = {
    id: `p${index * 2 + 1}`,
    supplierId: supplier.id,
    supplierName: supplier.name,
    description: 'Material de escritório',
    amount: Math.random() * 200 + 50,
    dueDate: addDays(today, Math.random() * 30 - 15).toISOString(),
    status: Math.random() > 0.5 ? 'paid' : 'pending',
  };

  const payable2: Payable = {
    id: `p${index * 2 + 2}`,
    supplierId: supplier.id,
    supplierName: supplier.name,
    description: 'Equipamentos de fisioterapia',
    amount: Math.random() * 1000 + 500,
    dueDate: addDays(today, Math.random() * 60 - 30).toISOString(),
    status: 'pending',
  };
  
  if (payable1.status === 'paid') {
      payable1.paymentDate = subDays(new Date(payable1.dueDate), 2).toISOString();
  }

  return [payable1, payable2];
});

export const initialPayables: Payable[] = generatedPayables.sort((a,b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());


// Mock Receivables from appointments
const generatedReceivables: Receivable[] = appointments
    .filter(appt => appt.status === 'completed')
    .map((appt, index) => {
        const procedure = procedures.find(p => p.id === appt.procedureId);
        const receivableStatus: 'pending' | 'received' = Math.random() > 0.3 ? 'received' : 'pending';
        let paymentDate: string | undefined = undefined;

        if (receivableStatus === 'received') {
            paymentDate = addDays(new Date(appt.end), Math.floor(Math.random() * 5)).toISOString();
        }

        return {
            id: `r${index + 1}`,
            appointmentId: appt.id,
            patientName: appt.patientName,
            agreementName: procedure?.agreementName || 'Particular',
            amount: procedure?.price || Math.random() * 150 + 80,
            status: receivableStatus,
            paymentDate: paymentDate,
        };
});

export const initialReceivables: Receivable[] = generatedReceivables.sort((a,b) => {
    const dateA = a.paymentDate ? new Date(a.paymentDate).getTime() : Infinity;
    const dateB = b.paymentDate ? new Date(b.paymentDate).getTime() : Infinity;
    return dateB - dateA;
});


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
    amount: 120.50 * (index + 1), // Consistent amount
    dueDate: addDays(today, (index * 7) - 15).toISOString(), // Consistent date
    status: (index % 2 === 0) ? 'paid' : 'pending',
  };

  const payable2: Payable = {
    id: `p${index * 2 + 2}`,
    supplierId: supplier.id,
    supplierName: supplier.name,
    description: 'Equipamentos de fisioterapia',
    amount: 550.75 * (index + 1), // Consistent amount
    dueDate: addDays(today, (index * 10) - 30).toISOString(), // Consistent date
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
        const receivableStatus: 'pending' | 'received' = (index % 3 === 0) ? 'pending' : 'received';
        let paymentDate: string | undefined = undefined;

        if (receivableStatus === 'received') {
            paymentDate = addDays(new Date(appt.end), (index % 5) + 1).toISOString();
        }

        return {
            id: `r${index + 1}`,
            appointmentId: appt.id,
            patientName: appt.patientName,
            agreementName: procedure?.agreementName || 'Particular',
            amount: procedure?.price || 150,
            status: receivableStatus,
            paymentDate: paymentDate,
        };
});

export const initialReceivables: Receivable[] = generatedReceivables.sort((a,b) => {
    if (a.paymentDate && b.paymentDate) {
        return new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime();
    }
    if (a.paymentDate) return -1;
    if (b.paymentDate) return 1;
    return 0;
});

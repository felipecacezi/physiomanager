
'use client';

import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { suppliers } from '../suppliers/data';
import { agreements } from '../agreements/data';
import { DataTable, type DataTableColumn } from '@/components/dashboard/data-table';

type Contact = {
  name: string;
  phone: string;
  email: string;
  type: 'Paciente' | 'Fisioterapeuta' | 'Fornecedor' | 'Convênio';
};

export default function PhonebookPage() {

  const allContacts = React.useMemo<Contact[]>(() => {
    const patientContacts: Contact[] = patients.map(p => ({
      name: p.name,
      phone: p.phone,
      email: p.email,
      type: 'Paciente',
    }));

    const physioContacts: Contact[] = physiotherapists.map(p => ({
      name: p.name,
      phone: 'N/A', // Assuming physios don't have a phone number in the data structure
      email: p.email,
      type: 'Fisioterapeuta',
    }));

    const supplierContacts: Contact[] = suppliers.map(s => ({
      name: s.contactName,
      phone: s.contactPhone,
      email: s.contactEmail,
      type: 'Fornecedor',
    }));

    const agreementContacts: Contact[] = agreements.map(a => ({
      name: a.contactName,
      phone: a.contactPhone,
      email: a.contactEmail,
      type: 'Convênio',
    }));

    return [...patientContacts, ...physioContacts, ...supplierContacts, ...agreementContacts].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const columns: DataTableColumn<Contact>[] = [
    {
        accessorKey: 'name',
        header: 'Nome',
        cell: (data) => <div className="font-medium">{data.name}</div>,
    },
    {
        accessorKey: 'email',
        header: 'Email',
        cell: (data) => <div>{data.email}</div>,
    },
    {
        accessorKey: 'phone',
        header: 'Telefone',
        cell: (data) => <div>{data.phone}</div>,
    },
    {
        accessorKey: 'type',
        header: 'Tipo',
        cell: (data) => <Badge variant="secondary">{data.type}</Badge>,
    },
  ];


  return (
    <>
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <DataTable
            columns={columns}
            data={allContacts}
            searchKey="name"
            searchPlaceholder="Buscar por nome ou tipo..."
            title="Lista Telefônica"
            description="Acesse os contatos da sua clínica."
        />
      </main>
    </>
  );
}

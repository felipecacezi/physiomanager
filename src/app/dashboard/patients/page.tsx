
'use client';

import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function PatientsPage() {
  return (
    <main className="flex flex-1 flex-col p-4 md:p-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Pacientes</h1>
          <p className="text-muted-foreground">
            Gerencie os pacientes da sua clínica.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Adicionar Paciente
        </Button>
      </div>
      <Card className="flex-1">
        {/* O conteúdo da tabela ou da listagem de pacientes irá aqui */}
      </Card>
    </main>
  );
}

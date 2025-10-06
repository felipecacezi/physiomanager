
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { addDays, subDays, format, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { appointments as initialAppointments, type Appointment, type AppointmentStatus } from '../dashboard/schedule/data';
import { physiotherapists } from '../dashboard/physiotherapists/data';
import { procedures } from '../dashboard/procedures/data';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const statusMap: Record<AppointmentStatus, { text: string; colorClass: string }> = {
    scheduled: { text: 'Agendado', colorClass: 'bg-green-100 dark:bg-green-900/30' },
    completed: { text: 'Atendido', colorClass: 'bg-blue-100 dark:bg-blue-900/30' },
    canceled: { text: 'Cancelou', colorClass: 'bg-gray-100 dark:bg-gray-900/30' },
    missed: { text: 'Faltou', colorClass: 'bg-red-100 dark:bg-red-900/30' },
    waiting: { text: 'Aguardando', colorClass: 'bg-yellow-100 dark:bg-yellow-900/30' },
    unconfirmed: { text: 'Falta Conf.', colorClass: 'bg-orange-100 dark:bg-orange-900/30' },
};

const statusOptions: { value: AppointmentStatus, label: string }[] = [
    { value: 'scheduled', label: 'Agendado' },
    { value: 'waiting', label: 'Aguardando' },
    { value: 'completed', label: 'Atendido' },
    { value: 'missed', label: 'Faltou' },
    { value: 'unconfirmed', label: 'Falta Conf.' },
    { value: 'canceled', label: 'Cancelou' },
];

export default function PhysiotherapistAgendaPage() {
  const { toast } = useToast();
  // Mocking the logged-in physiotherapist
  const loggedInPhysioId = '1'; 
  const loggedInPhysio = physiotherapists.find(p => p.id === loggedInPhysioId);

  const [allAppointments, setAllAppointments] = React.useState<Appointment[]>(
    initialAppointments.filter(a => a.physiotherapistId === loggedInPhysioId)
  );
  
  const [currentDate, setCurrentDate] = React.useState(startOfDay(new Date()));

  const handleStatusChange = (appointmentId: string, newStatus: AppointmentStatus) => {
    setAllAppointments(prev =>
      prev.map(appt => (appt.id === appointmentId ? { ...appt, status: newStatus } : appt))
    );
    toast({
        title: 'Status Atualizado',
        description: 'O status do agendamento foi alterado.',
    });
  };

  const dailyAppointments = React.useMemo(() => {
    return allAppointments
      .filter(appt => startOfDay(new Date(appt.start)).getTime() === currentDate.getTime())
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  }, [allAppointments, currentDate]);

  const dailyTotal = React.useMemo(() => {
    if (!loggedInPhysio) return 0;
    return dailyAppointments
        .filter(event => event.status === 'completed')
        .reduce((total, event) => {
            const procedure = procedures.find(p => p.id === event.procedureId);
            const procedurePrice = procedure?.price || 0;
            const commissionValue = procedurePrice * ((loggedInPhysio.commission || 0) / 100);
            return total + commissionValue;
        }, 0)
  }, [dailyAppointments, loggedInPhysio]);

  const getCommission = (appointment: Appointment) => {
    if (!loggedInPhysio || appointment.status !== 'completed') {
        return { percentage: 0, value: 0 };
    }
    const procedure = procedures.find(p => p.id === appointment.procedureId);
    const price = procedure?.price || 0;
    const percentage = loggedInPhysio.commission || 0;
    const value = price * (percentage / 100);
    return { percentage, value };
  }

  return (
    <main className="flex flex-1 flex-col p-4 md:p-8">
      <Card className="flex flex-1 flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Agenda do Dia</CardTitle>
              <CardDescription>Visualize e gerencie seus atendimentos diários.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setCurrentDate(subDays(currentDate, 1))}>
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <span className="font-semibold text-lg w-40 text-center">
                    {format(currentDate, "dd/MM/yyyy")}
                </span>
                <Button variant="ghost" size="icon" onClick={() => setCurrentDate(addDays(currentDate, 1))}>
                    <ChevronRight className="h-5 w-5" />
                </Button>
                <Button variant="outline" onClick={() => setCurrentDate(startOfDay(new Date()))}>
                    Hoje
                </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col flex-1 p-0">
          <div className="flex-1 overflow-y-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[80px]">Horário</TableHead>
                    <TableHead>Paciente</TableHead>
                    <TableHead>Tratamento</TableHead>
                    <TableHead className="w-[180px]">Status</TableHead>
                    <TableHead className="w-[120px] text-right">Valor Total</TableHead>
                    <TableHead className="w-[60px] text-right">%</TableHead>
                    <TableHead className="w-[100px] text-right">R$</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {dailyAppointments.length > 0 ? (
                        dailyAppointments.map(appt => {
                            const commission = getCommission(appt);
                            const procedure = procedures.find(p => p.id === appt.procedureId);
                            const procedurePrice = procedure?.price || 0;
                            return (
                                <TableRow key={appt.id} className={cn(statusMap[appt.status].colorClass)}>
                                    <TableCell className="font-medium">
                                        {format(new Date(appt.start), "HH:mm")}
                                    </TableCell>
                                    <TableCell>{appt.patientName}</TableCell>
                                    <TableCell>{appt.procedureName}</TableCell>
                                    <TableCell>
                                        <Select
                                            value={appt.status}
                                            onValueChange={(newStatus: AppointmentStatus) => handleStatusChange(appt.id, newStatus)}
                                        >
                                            <SelectTrigger className="bg-white dark:bg-card">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {statusOptions.map(option => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {procedurePrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {commission.value > 0 ? `${commission.percentage.toFixed(0)}%` : '-'}
                                    </TableCell>
                                    <TableCell className="text-right font-medium">
                                        {commission.value > 0 ? commission.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '-'}
                                    </TableCell>
                                </TableRow>
                            )
                        })
                    ) : (
                        <TableRow>
                            <TableCell colSpan={7} className="text-center h-24">
                                Nenhum atendimento para esta data.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
                 {dailyAppointments.length > 0 && (
                     <TableFooter>
                        <TableRow>
                            <TableCell colSpan={6} className="font-bold text-right">TOTAL (Atendidos)</TableCell>
                            <TableCell className="font-bold text-right text-lg">
                                {dailyTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            </TableCell>
                        </TableRow>
                    </TableFooter>
                 )}
            </Table>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}

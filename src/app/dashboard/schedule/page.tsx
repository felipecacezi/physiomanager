
'use client';

import * as React from 'react';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScheduleDialog } from '@/components/dashboard/schedule-dialog';
import { appointments as initialAppointments, type Appointment } from './data';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { procedures } from '../procedures/data';

const locales = {
  'pt-BR': ptBR,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const messages = {
  allDay: 'Dia Inteiro',
  previous: 'Anterior',
  next: 'Próximo',
  today: 'Hoje',
  month: 'Mês',
  week: 'Semana',
  day: 'Dia',
  agenda: 'Agenda',
  date: 'Data',
  time: 'Hora',
  event: 'Evento',
  noEventsInRange: 'Não há eventos neste período.',
  showMore: (total: number) => `+ Ver mais (${total})`,
};

function CalendarStyles() {
    return (
      <style>{`
        .rbc-calendar {
            --rbc-height: 700px;
        }

        .rbc-toolbar {
            --tw-mb: 1rem;
            margin-bottom: var(--tw-mb);
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .rbc-toolbar-label {
            font-size: 1.25rem;
            line-height: 1.75rem;
            font-weight: 700;
        }

        .rbc-btn-group {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .rbc-btn-group button {
            border-radius: 0.375rem;
            border-width: 1px;
            background-color: hsl(var(--card));
            padding-left: 0.75rem;
            padding-right: 0.75rem;
            padding-top: 0.375rem;
            padding-bottom: 0.375rem;
            font-size: 0.875rem;
            line-height: 1.25rem;
            font-weight: 500;
            color: hsl(var(--card-foreground));
            transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
            transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
            transition-duration: 150ms;
        }
        
        .rbc-btn-group button:hover {
            background-color: hsl(var(--muted));
        }

        .rbc-btn-group button.rbc-active {
            color: hsl(var(--primary-foreground));
            background-color: hsl(var(--primary));
        }

        .rbc-btn-group button.rbc-active:hover {
            background-color: hsl(var(--primary) / 0.9);
        }

        .rbc-event {
            border-radius: 0.375rem;
            background-color: hsl(var(--primary));
            padding: 0.25rem;
            font-size: 0.75rem;
            line-height: 1rem;
            color: hsl(var(--primary-foreground));
        }

        .rbc-day-bg.rbc-today {
            background-color: hsl(var(--accent) / 0.3);
        }
      `}</style>
    );
}

export default function SchedulePage() {
  const [appointments, setAppointments] = React.useState<Appointment[]>(initialAppointments);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const { toast } = useToast();

  const handleSelectEvent = (event: any) => {
    // The event passed by react-big-calendar has more properties than our Appointment type
    const appointment = appointments.find(a => a.id === event.id);
    if(appointment) {
        setSelectedAppointment(appointment);
        setIsModalOpen(true);
    }
  };

  const handleSelectSlot = ({ start, end }: { start: Date, end: Date }) => {
    setSelectedAppointment(null);
    setIsModalOpen(true);
  };

  const handleSaveAppointment = (data: Omit<Appointment, 'id'>) => {
    if (selectedAppointment) {
      // Edit existing appointment
      const updatedList = appointments.map((appt) =>
        appt.id === selectedAppointment.id ? { ...selectedAppointment, ...data } : appt
      );
      setAppointments(updatedList);
      toast({
        title: 'Agendamento Atualizado',
        description: `O agendamento foi atualizado com sucesso.`,
      });
    } else {
      // Add new appointment
      const newAppointment: Appointment = {
        id: (appointments.length + 1).toString(),
        ...data,
      };
      setAppointments([...appointments, newAppointment]);
      toast({
        title: 'Agendamento Criado',
        description: `Novo agendamento criado com sucesso.`,
      });
    }
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

    const handleDeleteAppointment = (appointmentId: string) => {
        setAppointments(appointments.filter(a => a.id !== appointmentId));
        toast({
            variant: "destructive",
            title: "Agendamento Excluído",
            description: "O agendamento foi removido da sua agenda.",
        });
        setIsModalOpen(false);
        setSelectedAppointment(null);
    };


  const events = appointments.map(appt => ({
      ...appt,
      title: `${appt.patientName} - ${appt.procedureName}`,
      start: new Date(appt.start),
      end: new Date(appt.end),
  }));

  return (
    <>
      <CalendarStyles />
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <Card className="h-full flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Agenda</CardTitle>
                <CardDescription>Gerencie os agendamentos da clínica.</CardDescription>
            </div>
            <Button onClick={() => handleSelectSlot({ start: new Date(), end: new Date() })}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Novo Agendamento
            </Button>
          </CardHeader>
          <CardContent className="flex-1">
            <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                selectable
                onSelectEvent={handleSelectEvent}
                onSelectSlot={handleSelectSlot}
                messages={messages}
                culture="pt-BR"
                defaultView={Views.MONTH}
                style={{ height: '100%' }}
            />
          </CardContent>
        </Card>
      </main>
      <ScheduleDialog
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        appointment={selectedAppointment}
        onSave={handleSaveAppointment}
        onDelete={handleDeleteAppointment}
        patients={patients}
        physiotherapists={physiotherapists}
        procedures={procedures}
      />
    </>
  );
}

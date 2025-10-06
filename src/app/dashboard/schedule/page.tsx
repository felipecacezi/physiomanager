
'use client';

import * as React from 'react';
import { Calendar, dateFnsLocalizer, EventProps } from 'react-big-calendar';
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
import { rooms } from '../rooms/data';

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

type CalendarEvent = Appointment & {
    title: string;
    start: Date;
    end: Date;
}

const CustomEvent = ({ event }: EventProps<CalendarEvent>) => (
    <div className='text-xs'>
      <strong className='font-bold'>{format(event.start, 'HH:mm')}</strong> - {event.patientName}
    </div>
);
  
const CustomAgendaEvent = ({ event }: EventProps<CalendarEvent>) => (
    <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: event.physiotherapistColor }}/>
        <div className="flex-1">
            <span className='font-medium'>{event.title}</span>
            <div className="text-sm text-muted-foreground flex gap-2">
                <span>{event.physiotherapistName}</span>
                <span>&bull;</span>
                <span>{event.roomName}</span>
            </div>
        </div>
    </div>
);

export default function SchedulePage() {
  const [appointments, setAppointments] = React.useState<Appointment[]>(initialAppointments);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const { toast } = useToast();

  const handleSelectEvent = (event: any) => {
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
      const updatedList = appointments.map((appt) =>
        appt.id === selectedAppointment.id ? { ...selectedAppointment, ...data } : appt
      );
      setAppointments(updatedList);
      toast({
        title: 'Agendamento Atualizado',
        description: `O agendamento foi atualizado com sucesso.`,
      });
    } else {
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


  const events: CalendarEvent[] = appointments.map(appt => ({
      ...appt,
      title: `${appt.patientName} - ${appt.procedureName}`,
      start: new Date(appt.start),
      end: new Date(appt.end),
  }));

  const eventPropGetter = React.useCallback(
    (event: CalendarEvent) => ({
      style: {
        backgroundColor: 'hsl(var(--primary) / 0.1)',
        borderLeft: `3px solid ${event.physiotherapistColor}`,
        color: 'hsl(var(--primary-foreground))',
      },
    }),
    []
  );

  return (
    <>
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <Card className="flex flex-1 flex-col">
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
          <CardContent>
            <div style={{ height: '700px' }}>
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
                    defaultView={'month'}
                    views={['month', 'week', 'day', 'agenda']}
                    eventPropGetter={eventPropGetter}
                    components={{
                        event: CustomEvent,
                        agenda: {
                            event: CustomAgendaEvent,
                        }
                    }}
                />
            </div>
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
        rooms={rooms}
      />
    </>
  );
}

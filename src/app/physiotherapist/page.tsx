
'use client';

import * as React from 'react';
import { Calendar, dateFnsLocalizer, EventProps, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { appointments as initialAppointments, type Appointment, type AppointmentStatus } from '../dashboard/schedule/data';
import { physiotherapists } from '../dashboard/physiotherapists/data';
import { procedures } from '../dashboard/procedures/data';
import { PhysioScheduleDialog } from '@/components/physiotherapist/physio-schedule-dialog';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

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
  previous: '<',
  next: '>',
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
    procedurePrice: number;
    commissionValue: number;
    commissionPercentage: number;
}

const statusMap: Record<AppointmentStatus, { text: string, variant: 'secondary' | 'default' | 'destructive' | 'outline' }> = {
    scheduled: { text: 'Agendado', variant: 'secondary' },
    completed: { text: 'Atendido', variant: 'default' },
    canceled: { text: 'Cancelado', variant: 'destructive' },
    missed: { text: 'Faltou', variant: 'destructive' },
    waiting: { text: 'Aguardando', variant: 'outline' },
    unconfirmed: { text: 'Falta Conf.', variant: 'outline' },
};


const CustomAgendaEvent = ({ event, isSelected }: EventProps<CalendarEvent>) => {
    const statusInfo = statusMap[event.status];
    return (
        <div className='flex items-center justify-between w-full gap-4'>
            <div className="flex items-center gap-2">
                <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: event.physiotherapistColor }}
                />
                <span>{event.patientName} ({event.procedureName})</span>
                <Badge variant={statusInfo.variant} className="text-xs">
                    {statusInfo.text}
                </Badge>
            </div>
            <div className={cn("flex items-center gap-4 font-bold", isSelected ? 'text-primary-foreground' : 'text-foreground')}>
                <span className='text-sm font-normal w-12 text-right'>{event.commissionPercentage.toFixed(0)}%</span>
                <span className='w-20 text-right'>{event.commissionValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
        </div>
      );
}

export default function PhysiotherapistSchedulePage() {
  // Mocking the logged-in physiotherapist
  const loggedInPhysioId = '1'; 
  const loggedInPhysio = physiotherapists.find(p => p.id === loggedInPhysioId);

  const [appointments, setAppointments] = React.useState<Appointment[]>(
    initialAppointments.filter(a => a.physiotherapistId === loggedInPhysioId)
  );

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const { toast } = useToast();
  
  const firstAppointmentDate = React.useMemo(() => {
    if (appointments.length > 0) {
      const sortedAppointments = [...appointments].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
      return new Date(sortedAppointments[0].start);
    }
    return new Date();
  }, [appointments]);

  const [agendaDate, setAgendaDate] = React.useState(firstAppointmentDate);
  
  React.useEffect(() => {
    setAgendaDate(firstAppointmentDate);
  }, [firstAppointmentDate]);


  const handleSelectEvent = (event: CalendarEvent) => {
    const appointment = appointments.find(a => a.id === event.id);
    if(appointment) {
        setSelectedAppointment(appointment);
        setIsModalOpen(true);
    }
  };

  const handleSaveAppointment = (data: Partial<Omit<Appointment, 'id'>>) => {
    if (selectedAppointment) {
      const updatedList = appointments.map((appt) =>
        appt.id === selectedAppointment.id ? { ...appt, ...data } : appt
      );
      setAppointments(updatedList);
      toast({
        title: 'Agendamento Atualizado',
        description: `O status do agendamento foi atualizado.`,
      });
    }
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const events: CalendarEvent[] = React.useMemo(() => {
    if (!loggedInPhysio) return [];

    return appointments.map(appt => {
        const procedure = procedures.find(p => p.id === appt.procedureId);
        const procedurePrice = procedure?.price || 0;
        const commissionPercentage = loggedInPhysio.commission || 0;
        const commissionValue = appt.status === 'completed' ? procedurePrice * (commissionPercentage / 100) : 0;

        return {
            ...appt,
            title: `${appt.patientName} - ${appt.procedureName}`,
            start: new Date(appt.start),
            end: new Date(appt.end),
            procedurePrice: procedurePrice,
            commissionValue: commissionValue,
            commissionPercentage: commissionPercentage,
        }
    });
  }, [appointments, loggedInPhysio]);
  
  const dayColorMap = React.useMemo(() => {
    const map = new Map<string, string>();
    if (!events.length) return map;

    const sortedEvents = [...events].sort((a,b) => a.start.getTime() - b.start.getTime());

    const uniqueDays = Array.from(new Set(sortedEvents.map(event => startOfDay(event.start).toISOString())));
    
    const colors = ['hsl(var(--card))', 'hsl(var(--muted))'];
    uniqueDays.forEach((day, index) => {
      map.set(day, colors[index % 2]);
    });
    return map;
  }, [events]);

  const eventPropGetter = React.useCallback(
    (event: CalendarEvent, start: Date, end: Date, isSelected: boolean) => {
      const dayKey = startOfDay(start).toISOString();
      const backgroundColor = dayColorMap.get(dayKey) || 'transparent';

      return {
        style: {
          backgroundColor: isSelected ? 'hsl(var(--primary))' : backgroundColor,
          color: isSelected ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))',
          borderColor: 'hsl(var(--border))',
          padding: '5px 10px',
        },
      };
    },
    [dayColorMap]
  );
  
  const handleNavigate = (newDate: Date) => {
    setAgendaDate(newDate);
  };

  const dailyTotal = React.useMemo(() => {
    return appointments
        .filter(event => event.status === 'completed' && startOfDay(new Date(event.start)).getTime() === startOfDay(agendaDate).getTime())
        .reduce((total, event) => {
            const procedure = procedures.find(p => p.id === event.procedureId);
            const procedurePrice = procedure?.price || 0;
            const commissionValue = procedurePrice * ((loggedInPhysio?.commission || 0) / 100);
            return total + commissionValue;
        }, 0)
  }, [appointments, agendaDate, loggedInPhysio]);

  return (
      <>
        <main className="flex flex-1 flex-col p-4 md:p-8">
            <Card className="flex flex-1 flex-col">
            <CardHeader>
                <div>
                    <CardTitle>Minha Agenda</CardTitle>
                    <CardDescription>Visualize seus agendamentos e comissões.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-1">
                <div style={{ height: '75vh' }} className="flex-1">
                    <Calendar<CalendarEvent>
                        localizer={localizer}
                        events={events}
                        startAccessor="start"
                        endAccessor="end"
                        messages={messages}
                        culture="pt-BR"
                        defaultView={Views.AGENDA}
                        views={[Views.AGENDA]}
                        date={agendaDate}
                        onNavigate={handleNavigate}
                        length={1}
                        eventPropGetter={eventPropGetter}
                        onSelectEvent={handleSelectEvent}
                        selectable
                        components={{
                            agenda: {
                                event: CustomAgendaEvent,
                            },
                        }}
                        formats={{
                            agendaHeaderFormat: ({ start }, culture, localizer) =>
                                localizer 
                                ? localizer.format(start, 'PPP', culture)
                                : '',
                        }}
                    />
                </div>
            </CardContent>
            <CardFooter className='justify-end bg-muted/50 py-4 px-6'>
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Atendido (dia)</p>
                    <p className="text-xl font-bold">{dailyTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                </div>
            </CardFooter>
            </Card>
        </main>
        <PhysioScheduleDialog
            isOpen={isModalOpen}
            onOpenChange={setIsModalOpen}
            appointment={selectedAppointment}
            onSave={handleSaveAppointment}
        />
      </>
  );
}

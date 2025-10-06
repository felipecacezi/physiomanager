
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
} from '@/components/ui/card';
import { appointments as initialAppointments, type Appointment } from '../dashboard/schedule/data';
import { physiotherapists } from '../dashboard/physiotherapists/data';
import { procedures } from '../dashboard/procedures/data';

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
}

const CustomAgendaEvent = ({ event }: EventProps<CalendarEvent>) => (
    <div className='flex items-center justify-between w-full gap-4'>
        <div className="flex items-center gap-2">
            <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: event.physiotherapistColor }}
            />
            <span>{event.patientName} ({event.procedureName})</span>
        </div>
        <span className='font-bold text-foreground'>{event.commissionValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
    </div>
  );

export default function PhysiotherapistSchedulePage() {
  // Mocking the logged-in physiotherapist
  const loggedInPhysioId = '1'; 
  const loggedInPhysio = physiotherapists.find(p => p.id === loggedInPhysioId);

  const appointments = React.useMemo(() => {
    if (!loggedInPhysioId) return [];
    return initialAppointments.filter(a => a.physiotherapistId === loggedInPhysioId);
  }, [loggedInPhysioId]);


  const events: CalendarEvent[] = React.useMemo(() => {
    if (!loggedInPhysio) return [];

    return appointments.map(appt => {
        const procedure = procedures.find(p => p.id === appt.procedureId);
        const procedurePrice = procedure?.price || 0;
        const commissionPercentage = loggedInPhysio.commission || 0;
        const commissionValue = procedurePrice * (commissionPercentage / 100);

        return {
            ...appt,
            title: `${appt.patientName} - ${appt.procedureName}`,
            start: new Date(appt.start),
            end: new Date(appt.end),
            procedurePrice: procedurePrice,
            commissionValue: commissionValue,
        }
    });
  }, [appointments, loggedInPhysio]);
  
  const dayColorMap = React.useMemo(() => {
    const map = new Map<string, string>();
    const uniqueDays = Array.from(new Set(events.map(event => startOfDay(event.start).toISOString()))).sort();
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

  return (
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <Card className="flex flex-1 flex-col">
          <CardHeader>
            <div>
                <CardTitle>Minha Agenda</CardTitle>
                <CardDescription>Visualize seus agendamentos e comissões.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div style={{ height: '75vh' }}>
                <Calendar<CalendarEvent>
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    messages={messages}
                    culture="pt-BR"
                    defaultView={Views.AGENDA}
                    views={[Views.AGENDA]}
                    eventPropGetter={eventPropGetter}
                    components={{
                        agenda: {
                            event: CustomAgendaEvent,
                        },
                    }}
                    formats={{
                        agendaHeaderFormat: ({ start, end }, culture, localizer) =>
                            localizer 
                            ? `${localizer.format(start, 'dd/MM/yyyy', culture)} – ${localizer.format(end, 'dd/MM/yyyy', culture)}`
                            : '',
                    }}
                />
            </div>
          </CardContent>
        </Card>
      </main>
  );
}

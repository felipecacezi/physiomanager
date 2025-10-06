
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

const CustomEvent = ({ event }: EventProps<CalendarEvent>) => (
    <div className='text-xs p-1'>
      <p><strong>{format(event.start, 'HH:mm')}</strong> - {event.patientName}</p>
      <p className='font-bold mt-1'>{event.commissionValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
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

  const eventPropGetter = React.useCallback(
    (event: CalendarEvent) => ({
      style: {
        backgroundColor: event.physiotherapistColor,
        borderColor: event.physiotherapistColor,
        color: '#fff',
        borderRadius: '5px',
      },
    }),
    []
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
                <Calendar
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    messages={messages}
                    culture="pt-BR"
                    defaultView={'week'}
                    views={['week', 'day']}
                    eventPropGetter={eventPropGetter}
                    components={{
                        event: CustomEvent,
                    }}
                    formats={{
                        dayHeaderFormat: (date, culture, localizer) =>
                            localizer ? localizer.format(date, 'dddd, dd/MM', culture) : '',
                        dayRangeHeaderFormat: ({ start, end }, culture, localizer) =>
                            localizer 
                            ? `${localizer.format(start, 'dd/MM', culture)} - ${localizer.format(end, 'dd/MM', culture)}`
                            : '',
                    }}
                />
            </div>
          </CardContent>
        </Card>
      </main>
  );
}

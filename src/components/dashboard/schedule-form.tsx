
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { Appointment, AppointmentStatus } from '@/app/dashboard/schedule/data';
import type { Patient } from '@/app/dashboard/patients/data';
import type { Physiotherapist } from '@/app/dashboard/physiotherapists/data';
import type { Procedure } from '@/app/dashboard/procedures/data';
import type { Room } from '@/app/dashboard/rooms/data';
import React, { useEffect } from 'react';

const formSchema = z.object({
  patientId: z.string({ required_error: 'Selecione o paciente.' }),
  physiotherapistId: z.string({ required_error: 'Selecione o fisioterapeuta.' }),
  procedureId: z.string({ required_error: 'Selecione o procedimento.' }),
  roomId: z.string({ required_error: 'Selecione a sala.' }),
  date: z.date({ required_error: 'Selecione a data.' }),
  time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'Hora inválida.'}),
  status: z.enum(['scheduled', 'completed', 'canceled', 'waiting', 'missed', 'unconfirmed']),
  notes: z.string().optional(),
});

const statusOptions: { value: AppointmentStatus, label: string }[] = [
    { value: 'scheduled', label: 'Agendado' },
    { value: 'waiting', label: 'Aguardando' },
    { value: 'completed', label: 'Atendido' },
    { value: 'missed', label: 'Faltou' },
    { value: 'unconfirmed', label: 'Falta Conf.' },
    { value: 'canceled', label: 'Cancelou' },
];


interface ScheduleFormProps {
  onSubmit: (data: Omit<Appointment, 'id'>) => void;
  appointment: Appointment | null;
  patients: Patient[];
  physiotherapists: Physiotherapist[];
  procedures: Procedure[];
  rooms: Room[];
  children: React.ReactNode;
}

export function ScheduleForm({ onSubmit, appointment, patients, physiotherapists, procedures, rooms, children }: ScheduleFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientId: '',
      physiotherapistId: '',
      procedureId: '',
      roomId: '',
      date: new Date(),
      time: format(new Date(), 'HH:mm'),
      status: 'scheduled',
      notes: '',
    },
  });

  useEffect(() => {
    if (appointment) {
      const startDate = new Date(appointment.start);
      form.reset({
        patientId: appointment.patientId,
        physiotherapistId: appointment.physiotherapistId,
        procedureId: appointment.procedureId,
        roomId: appointment.roomId,
        date: startDate,
        time: format(startDate, 'HH:mm'),
        status: appointment.status,
        notes: appointment.notes || '',
      });
    } else {
        form.reset({
            patientId: '',
            physiotherapistId: '',
            procedureId: '',
            roomId: '',
            date: new Date(),
            time: format(new Date(), 'HH:mm'),
            status: 'scheduled',
            notes: '',
        });
    }
  }, [appointment, form]);
  
  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    const patient = patients.find(p => p.id === values.patientId);
    const physio = physiotherapists.find(p => p.id === values.physiotherapistId);
    const procedure = procedures.find(p => p.id === values.procedureId);
    const room = rooms.find(r => r.id === values.roomId);

    if (!patient || !physio || !procedure || !room) return;

    const [hours, minutes] = values.time.split(':').map(Number);
    const start = new Date(values.date);
    start.setHours(hours, minutes);

    const end = new Date(start);
    end.setHours(start.getHours() + 1); // Assuming 1-hour slots

    onSubmit({
      patientId: values.patientId,
      patientName: patient.name,
      physiotherapistId: values.physiotherapistId,
      physiotherapistName: physio.name,
      physiotherapistColor: physio.color,
      procedureId: values.procedureId,
      procedureName: procedure.name,
      roomId: values.roomId,
      roomName: room.name,
      start: start.toISOString(),
      end: end.toISOString(),
      status: values.status,
      notes: values.notes,
    });
  };

  return (
    <Form {...form}>
      <form id="schedule-form" onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="patientId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Paciente</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Selecione o paciente" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {patients.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="physiotherapistId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fisioterapeuta</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Selecione o fisioterapeuta" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {physiotherapists.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="procedureId"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Procedimento</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    {procedures.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="roomId"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Sala</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    {rooms.map((r) => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
                <FormItem className="flex flex-col">
                    <FormLabel>Data</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                        <FormControl>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                            )}
                            >
                            {field.value ? (
                                format(field.value, "PPP", { locale: ptBR })
                            ) : (
                                <span>Selecione a data</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date("1900-01-01")}
                            initialFocus
                            locale={ptBR}
                        />
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                </FormItem>
            )}
            />
            <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Hora</FormLabel>
                        <FormControl>
                            <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
            )} />
        </div>
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                   {statusOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Observações</FormLabel>
              <FormControl>
                <Textarea placeholder="Adicione observações sobre o agendamento..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {children}
      </form>
    </Form>
  );
}

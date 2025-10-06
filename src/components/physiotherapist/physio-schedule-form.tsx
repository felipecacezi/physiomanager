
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
import { Textarea } from '@/components/ui/textarea';
import type { Appointment, AppointmentStatus } from '@/app/dashboard/schedule/data';
import React, { useEffect } from 'react';

const formSchema = z.object({
  status: z.enum(['scheduled', 'completed', 'canceled', 'waiting', 'missed', 'unconfirmed']),
  notes: z.string().optional(),
});

interface PhysioScheduleFormProps {
  onSubmit: (data: Partial<Omit<Appointment, 'id'>>) => void;
  appointment: Appointment | null;
  children: React.ReactNode;
}

export function PhysioScheduleForm({ onSubmit, appointment, children }: PhysioScheduleFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (appointment) {
      form.reset({
        status: appointment.status,
        notes: appointment.notes || '',
      });
    }
  }, [appointment, form]);
  
  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
  };

  return (
    <Form {...form}>
      <form id="physio-schedule-form" onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className='p-4 border rounded-md bg-muted/50'>
            <p className='text-sm font-medium'>{appointment?.patientName}</p>
            <p className='text-sm text-muted-foreground'>{appointment?.procedureName}</p>
            <p className='text-sm text-muted-foreground'>{appointment ? new Date(appointment.start).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' }) : ''}</p>
        </div>
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status do Atendimento</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="scheduled">Agendado</SelectItem>
                  <SelectItem value="waiting">Aguardando</SelectItem>
                  <SelectItem value="completed">Atendido</SelectItem>
                  <SelectItem value="missed">Faltou</SelectItem>
                  <SelectItem value="unconfirmed">Falta Conf.</SelectItem>
                  <SelectItem value="canceled">Cancelado</SelectItem>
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
              <FormLabel>Observações (Opcional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Adicione observações sobre o atendimento..." {...field} />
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

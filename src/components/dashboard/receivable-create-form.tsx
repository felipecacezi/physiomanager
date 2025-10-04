
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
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
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { Receivable } from '@/app/dashboard/financial/data';
import type { Patient } from '@/app/dashboard/patients/data';
import type { Procedure } from '@/app/dashboard/procedures/data';
import { useEffect } from 'react';

const formSchema = z.object({
  patientId: z.string({ required_error: 'Selecione um paciente.' }),
  procedureId: z.string({ required_error: 'Selecione um procedimento.' }),
  status: z.enum(['pending', 'received']),
  paymentDate: z.date().optional(),
}).refine(data => data.status === 'pending' || !!data.paymentDate, {
    message: 'A data de recebimento é obrigatória para contas recebidas.',
    path: ['paymentDate'],
});


interface ReceivableCreateFormProps {
  onSubmit: (data: Omit<Receivable, 'id' | 'appointmentId'>) => void;
  patients: Patient[];
  procedures: Procedure[];
}

export function ReceivableCreateForm({ onSubmit, patients, procedures }: ReceivableCreateFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        status: 'pending',
    }
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    const patient = patients.find(p => p.id === values.patientId);
    const procedure = procedures.find(p => p.id === values.procedureId);

    if (!patient || !procedure) return;

    onSubmit({
      patientName: patient.name,
      agreementName: procedure.agreementName,
      amount: procedure.price,
      status: values.status,
      paymentDate: values.paymentDate?.toISOString(),
    });
    form.reset();
  };
  
  const status = form.watch('status');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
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
          name="procedureId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Procedimento</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Selecione o procedimento" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {procedures.map((p) => <SelectItem key={p.id} value={p.id}>{`${p.name} (${p.agreementName})`}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="received">Recebido</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        {status === 'received' && (
            <FormField
                control={form.control}
                name="paymentDate"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel>Data de Recebimento</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={"outline"}
                                className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                                >
                                {field.value ? format(field.value, "PPP", { locale: ptBR }) : <span>Selecione a data</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus locale={ptBR}/>
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                )}
            />
        )}
        <div className="flex justify-end pt-4">
          <Button type="submit">Lançar Recebimento</Button>
        </div>
      </form>
    </Form>
  );
}

    
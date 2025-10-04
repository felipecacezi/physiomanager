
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
import { useEffect } from 'react';

const formSchema = z.object({
  status: z.enum(['pending', 'received']),
  paymentDate: z.date().optional(),
}).refine(data => data.status === 'pending' || !!data.paymentDate, {
    message: 'A data de recebimento é obrigatória para contas recebidas.',
    path: ['paymentDate'],
});

interface ReceivableFormProps {
  onSubmit: (data: Partial<Receivable>) => void;
  receivable: Receivable | null;
}

export function ReceivableForm({ onSubmit, receivable }: ReceivableFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (receivable) {
      form.reset({
        status: receivable.status,
        paymentDate: receivable.paymentDate ? new Date(receivable.paymentDate) : undefined,
      });
    }
  }, [receivable, form]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit({
      ...values,
      paymentDate: values.paymentDate?.toISOString(),
    });
    form.reset();
  };
  
  const status = form.watch('status');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className='p-4 border rounded-md bg-muted/50'>
            <p className='text-sm font-medium'>{receivable?.patientName}</p>
            <p className='text-sm text-muted-foreground'>{receivable?.agreementName}</p>
            <p className='text-lg font-bold mt-2'>{receivable?.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
        </div>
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
          <Button type="submit">Salvar Alterações</Button>
        </div>
      </form>
    </Form>
  );
}

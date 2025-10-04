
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
import { Input } from '@/components/ui/input';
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
import type { Payable } from '@/app/dashboard/financial/data';
import type { Supplier } from '@/app/dashboard/suppliers/data';
import { useEffect } from 'react';

const formSchema = z.object({
  supplierId: z.string({ required_error: 'Selecione um fornecedor.' }),
  description: z.string().min(2, { message: 'A descrição é obrigatória.' }),
  amount: z.string().refine(val => !isNaN(parseFloat(val.replace(',', '.'))), {
    message: "O valor deve ser um número.",
  }).pipe(z.coerce.number().min(0.01, { message: 'O valor deve ser maior que zero.' })),
  dueDate: z.date({ required_error: 'Selecione a data de vencimento.' }),
  status: z.enum(['pending', 'paid']),
  paymentDate: z.date().optional(),
}).refine(data => data.status === 'pending' || !!data.paymentDate, {
    message: 'A data de pagamento é obrigatória para contas pagas.',
    path: ['paymentDate'],
});

interface PayableFormProps {
  onSubmit: (data: Omit<Payable, 'id'>) => void;
  payable: Payable | null;
  suppliers: Supplier[];
}

export function PayableForm({ onSubmit, payable, suppliers }: PayableFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (payable) {
      form.reset({
        supplierId: payable.supplierId,
        description: payable.description,
        amount: payable.amount,
        dueDate: new Date(payable.dueDate),
        status: payable.status,
        paymentDate: payable.paymentDate ? new Date(payable.paymentDate) : undefined,
      });
    } else {
      form.reset({
        supplierId: '',
        description: '',
        amount: 0,
        dueDate: new Date(),
        status: 'pending',
        paymentDate: undefined,
      });
    }
  }, [payable, form]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    const supplier = suppliers.find(s => s.id === values.supplierId);
    if (!supplier) return;

    onSubmit({
      ...values,
      supplierName: supplier.name,
      dueDate: values.dueDate.toISOString(),
      paymentDate: values.paymentDate?.toISOString(),
    });
    form.reset();
  };
  
  const status = form.watch('status');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="supplierId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fornecedor</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Selecione o fornecedor" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {suppliers.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl><Input placeholder="Ex: Aluguel do consultório" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Valor (R$)</FormLabel>
              <FormControl>
                <Input 
                    type="text" 
                    placeholder="0,00" 
                    {...field}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      value = (parseInt(value, 10) / 100).toFixed(2).replace('.', ',');
                      if (value === 'NaN,aN') value = '';
                      field.onChange(value);
                    }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
            control={form.control}
            name="dueDate"
            render={({ field }) => (
                <FormItem className="flex flex-col">
                    <FormLabel>Data de Vencimento</FormLabel>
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
                  <SelectItem value="paid">Pago</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        {status === 'paid' && (
            <FormField
                control={form.control}
                name="paymentDate"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel>Data de Pagamento</FormLabel>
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
          <Button type="submit">Salvar</Button>
        </div>
      </form>
    </Form>
  );
}

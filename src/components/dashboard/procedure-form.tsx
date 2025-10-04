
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
import type { Procedure } from '@/app/dashboard/procedures/data';
import { procedureGroups } from '@/app/dashboard/procedures/data';
import type { Agreement } from '@/app/dashboard/agreements/data';
import { useEffect } from 'react';

const formSchema = z.object({
  tussCode: z.string().min(8, {
    message: 'O código TUSS deve ter 8 dígitos.',
  }).max(8, {
    message: 'O código TUSS deve ter 8 dígitos.',
  }),
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  tussGroup: z.string({
    required_error: "Selecione um grupo TUSS.",
  }),
  agreementId: z.string({
    required_error: "Selecione um convênio.",
  }),
  price: z.string().refine(val => !isNaN(parseFloat(val.replace(',', '.'))), {
    message: "O valor deve ser um número.",
  }).pipe(z.coerce.number().min(0, {
    message: 'O valor deve ser positivo.',
  })),
});

type ProcedureFormValues = Omit<Procedure, 'id' | 'agreementName' | 'price'> & { price: number };

interface ProcedureFormProps {
  onSubmit: (data: ProcedureFormValues) => void;
  procedure: Procedure | null;
  agreements: Agreement[];
}

export function ProcedureForm({ onSubmit, procedure, agreements }: ProcedureFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tussCode: '',
      name: '',
      tussGroup: '',
      agreementId: '',
      price: 0,
    },
  });

  useEffect(() => {
    if (procedure) {
      form.reset({
        tussCode: procedure.tussCode,
        name: procedure.name,
        tussGroup: procedure.tussGroup,
        agreementId: procedure.agreementId,
        price: procedure.price,
      });
    } else {
      form.reset({
        tussCode: '',
        name: '',
        tussGroup: '',
        agreementId: '',
        price: 0,
      });
    }
  }, [procedure, form]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
    form.reset();
  };
  
  const handleTussCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    form.setValue('tussCode', value);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="tussCode"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Código TUSS</FormLabel>
                    <FormControl>
                        <Input 
                            placeholder="Ex: 20104279" 
                            {...field}
                            maxLength={8}
                            onChange={handleTussCodeChange}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="tussGroup"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Grupo TUSS</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Selecione o grupo" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {procedureGroups.map((group) => (
                                <SelectItem key={group} value={group}>{group}</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do Procedimento</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Consulta Fisioterapêutica" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="agreementId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Convênio</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o convênio" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {agreements.map((agreement) => (
                        <SelectItem key={agreement.id} value={agreement.id}>{agreement.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Valor de Repasse (R$)</FormLabel>
              <FormControl>
                <Input 
                    type="text" 
                    placeholder="0,00" 
                    {...field}
                    onChange={(e) => {
                      let value = e.target.value;
                      value = value.replace(/\D/g, '');
                      value = (parseInt(value, 10) / 100).toFixed(2);
                      value = value.replace('.', ',');
                      if (value === 'NaN,NaN') value = '';
                      field.onChange(value);
                    }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end pt-4">
          <Button type="submit">Salvar Alterações</Button>
        </div>
      </form>
    </Form>
  );
}

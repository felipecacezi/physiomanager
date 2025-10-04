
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Agreement } from '@/app/dashboard/agreements/data';
import { useEffect } from 'react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  ansRegister: z.string().min(6, {
    message: 'O registro ANS deve ter 6 dígitos.',
  }),
  status: z.enum(['active', 'inactive'], {
    required_error: 'Selecione um status.',
  }),
});

type AgreementFormValues = Omit<Agreement, 'id'>;

interface AgreementFormProps {
  onSubmit: (data: AgreementFormValues) => void;
  agreement: Agreement | null;
}

export function AgreementForm({ onSubmit, agreement }: AgreementFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      ansRegister: '',
      status: 'active',
    },
  });

  useEffect(() => {
    if (agreement) {
      form.reset({
        name: agreement.name,
        ansRegister: agreement.ansRegister,
        status: agreement.status,
      });
    } else {
      form.reset({
        name: '',
        ansRegister: '',
        status: 'active',
      });
    }
  }, [agreement, form]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values);
    form.reset();
  };
  
  const handleAnsRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    let formattedValue = value;
    if (value.length > 5) {
      formattedValue = `${value.slice(0, 5)}-${value.slice(5, 6)}`;
    }
    form.setValue('ansRegister', formattedValue);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do Convênio</FormLabel>
              <FormControl>
                <Input placeholder="Nome do convênio" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="ansRegister"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Registro ANS</FormLabel>
              <FormControl>
                <Input 
                    placeholder="00000-0" 
                    {...field}
                    onChange={handleAnsRegisterChange} 
                    maxLength={7}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Status</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-4"
                >
                  <FormItem className="flex items-center space-x-2">
                    <FormControl>
                      <RadioGroupItem value="active" />
                    </FormControl>
                    <FormLabel className="font-normal">Ativo</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2">
                    <FormControl>
                      <RadioGroupItem value="inactive" />
                    </FormControl>
                    <FormLabel className="font-normal">Inativo</FormLabel>
                  </FormItem>
                </RadioGroup>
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

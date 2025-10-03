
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
import type { Physiotherapist } from '@/app/dashboard/physiotherapists/data';
import { useEffect } from 'react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  email: z.string().email({
    message: 'Por favor, insira um email válido.',
  }),
  crefito: z.string().min(2, {
    message: 'O CREFITO é obrigatório.',
  }),
  commission: z.string().refine(val => /^\d+$/.test(val), {
    message: "A comissão deve ser um número.",
  }).pipe(z.coerce.number().min(0, {
    message: 'A comissão deve ser no mínimo 0%.',
  }).max(100, {
    message: 'A comissão não pode ser maior que 100%.',
  })),
  password: z.string().min(6, {
    message: "A senha deve ter pelo menos 6 caracteres."
  }).optional().or(z.literal('')),
  confirmPassword: z.string().optional(),
  status: z.enum(['active', 'inactive'], {
    required_error: 'Selecione um status.',
  }),
}).refine(data => {
    if (data.password && data.password !== data.confirmPassword) {
        return false;
    }
    return true;
}, {
    message: "As senhas não correspondem.",
    path: ["confirmPassword"],
});

type PhysiotherapistFormValues = Omit<Physiotherapist, 'id' | 'commission'> & { commission: number; password?: string };

interface PhysiotherapistFormProps {
  onSubmit: (data: PhysiotherapistFormValues) => void;
  physiotherapist: Physiotherapist | null;
}

export function PhysiotherapistForm({ onSubmit, physiotherapist }: PhysiotherapistFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      crefito: '',
      commission: 50,
      status: 'active',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    if (physiotherapist) {
      form.reset({
        name: physiotherapist.name,
        email: physiotherapist.email,
        crefito: physiotherapist.crefito,
        commission: physiotherapist.commission,
        status: physiotherapist.status,
        password: '',
        confirmPassword: '',
      });
    } else {
      form.reset({
        name: '',
        email: '',
        crefito: '',
        commission: 50,
        status: 'active',
        password: '',
        confirmPassword: ''
      });
    }
  }, [physiotherapist, form]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    const { confirmPassword, ...dataToSubmit } = values;
    onSubmit(dataToSubmit);
    form.reset();
  };

  const handleCrefitoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // Remove all non-alphanumeric characters
    value = value.replace(/[^a-zA-Z0-9]/g, '');

    // Get numbers and letters
    let numbers = value.match(/\d/g)?.join('') || '';
    let letters = value.match(/[a-zA-Z]/g)?.join('') || '';

    // Limit the length
    numbers = numbers.slice(0, 5);
    letters = letters.slice(0, 1).toUpperCase();

    let formattedValue = numbers;
    if (numbers.length === 5 && letters) {
      formattedValue += `-${letters}`;
    } else if (value.length > 5 && value.includes('-')) {
      formattedValue = `${numbers}-${letters}`;
    }

    form.setValue('crefito', formattedValue);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input placeholder="Nome do fisioterapeuta" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="email@exemplo.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="crefito"
            render={({ field }) => (
              <FormItem>
                <FormLabel>CREFITO</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="12345-F" 
                    {...field}
                    onChange={handleCrefitoChange}
                    maxLength={7}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="commission"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Comissão (%)</FormLabel>
                <FormControl>
                  <Input type="number" min="0" max="100" placeholder="50" {...field} onChange={e => {
                    const { value } = e.target;
                    if (/^\d*$/.test(value)) {
                      field.onChange(value);
                    }
                  }}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Senha</FormLabel>
              <FormControl>
                <Input type="password" placeholder={physiotherapist ? "Deixe em branco para não alterar" : "Defina uma senha"} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirme a Senha</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Confirme a senha" {...field} />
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

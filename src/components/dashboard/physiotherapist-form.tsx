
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
    let value = e.target.value.toUpperCase();
    
    // Remove all non-alphanumeric characters except hyphen
    value = value.replace(/[^A-Z0-9-]/g, '');

    // Allow only one hyphen and ensure it's in the correct position
    const parts = value.split('-');
    if (parts.length > 2) {
      value = `${parts[0]}-${parts.slice(1).join('')}`;
    }

    let digits = parts[0] ? parts[0].replace(/[^0-9]/g, '') : '';
    let letter = parts[1] ? parts[1].replace(/[^A-Z]/g, '') : '';

    digits = digits.slice(0, 5);
    letter = letter.slice(0, 1);
    
    if (value.includes('-')) {
        if (digits.length === 5 && letter.length > 0) {
            e.target.value = `${digits}-${letter}`;
        } else if (digits.length > 0) {
            e.target.value = `${digits}${letter ? '-' + letter : '-'}`;
        } else {
            e.target.value = '';
        }
    } else if (digits.length > 0) {
        e.target.value = digits;
    } else {
       e.target.value = '';
    }

    // Automatically add hyphen after 5 digits if user continues typing
    if (value.length === 5 && !value.includes('-') && /^\d{5}$/.test(value)) {
        e.target.value = value + '-';
    } else if (value.length > 5 && !value.includes('-')) {
         e.target.value = value.slice(0,5) + '-' + value.slice(5,6).replace(/[^A-Z]/g, '');
    }

    form.setValue('crefito', e.target.value);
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

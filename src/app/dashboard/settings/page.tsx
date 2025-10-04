
'use client';

import * as React from 'react';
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';
import { Upload } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const profileFormSchema = z.object({
  clinicName: z.string().min(2, {
    message: 'O nome da clínica deve ter pelo menos 2 caracteres.',
  }),
  cnpj: z.string().min(18, {
    message: 'O CNPJ deve ser válido.',
  }),
  email: z.string().email({
    message: 'Por favor, insira um email válido.',
  }),
  phone: z.string().min(10, {
    message: 'O telefone deve ter pelo menos 10 dígitos.',
  }),
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zip: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const passwordFormSchema = z.object({
    currentPassword: z.string().min(1, { message: "A senha atual é obrigatória." }),
    newPassword: z.string().min(6, { message: "A nova senha deve ter pelo menos 6 caracteres." }),
    confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "As senhas não correspondem.",
    path: ["confirmPassword"],
});

type PasswordFormValues = z.infer<typeof passwordFormSchema>;

const userFormSchema = z.object({
    name: z.string().min(2, { message: "O nome é obrigatório." }),
    email: z.string().email({ message: "Por favor, insira um email válido." }),
    password: z.string().min(6, { message: "A senha deve ter pelo menos 6 caracteres." }),
    role: z.enum(['admin', 'physiotherapist'], { required_error: 'Selecione uma função.' })
});

type UserFormValues = z.infer<typeof userFormSchema>;


export default function SettingsPage() {
    const { toast } = useToast();
    const [logoPreview, setLogoPreview] = React.useState<string | null>("https://placehold.co/300x100/E2E8F0/A0AEC0?text=Sua+Logo");
    const fileInputRef = React.useRef<HTMLInputElement>(null);


    const profileForm = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            clinicName: 'PhysioClinic',
            cnpj: '12.345.678/0001-99',
            email: 'contato@physioclinic.com',
            phone: '(11) 2345-6789',
            street: 'Rua das Flores, 123',
            city: 'São Paulo',
            state: 'SP',
            zip: '01234-567',
        },
    });

    const passwordForm = useForm<PasswordFormValues>({
        resolver: zodResolver(passwordFormSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        }
    });

    const userForm = useForm<UserFormValues>({
        resolver: zodResolver(userFormSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: undefined,
        }
    });

    function onProfileSubmit(data: ProfileFormValues) {
        console.log(data);
        toast({
            title: "Configurações Salvas",
            description: "As informações da sua clínica foram atualizadas com sucesso.",
        })
    }
    
    function onPasswordSubmit(data: PasswordFormValues) {
        console.log(data);
        // TODO: Handle password change logic
        toast({
            title: "Senha Alterada",
            description: "Sua senha foi alterada com sucesso.",
        });
        passwordForm.reset();
    }

    function onUserSubmit(data: UserFormValues) {
        console.log(data);
        // TODO: Handle user creation logic
        toast({
            title: "Usuário Criado",
            description: `O usuário ${data.name} foi criado com sucesso.`,
        });
        userForm.reset();
    }
    
    const handleCnpjChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value;
        value = value.replace(/\D/g, '');
        value = value.replace(/^(\d{2})(\d)/, '$1.$2');
        value = value.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
        value = value.replace(/\.(\d{3})(\d)/, '.$1/$2');
        value = value.replace(/(\d{4})(\d)/, '$1-$2');
        profileForm.setValue('cnpj', value);
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogoSubmit = () => {
        // TODO: Handle logo upload logic
        console.log("Logo a ser salva:", logoPreview);
        toast({
            title: "Logo Atualizada",
            description: "A logo da sua clínica foi atualizada com sucesso.",
        })
    };

    return (
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
             <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-2xl font-bold">Configurações</h1>
                    <p className="text-muted-foreground">Gerencie as informações da sua clínica e sua conta.</p>
                </div>
            </div>
            <Tabs defaultValue="profile" className="flex flex-1 flex-col">
                <TabsList className="grid w-full max-w-lg grid-cols-4">
                    <TabsTrigger value="profile">Perfil da Clínica</TabsTrigger>
                    <TabsTrigger value="appearance">Aparência</TabsTrigger>
                    <TabsTrigger value="security">Segurança</TabsTrigger>
                    <TabsTrigger value="users">Usuários</TabsTrigger>
                </TabsList>
                <TabsContent value="profile" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Perfil da Clínica</CardTitle>
                            <CardDescription>
                                Essas informações serão usadas para identificar sua clínica em relatórios e documentos.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...profileForm}>
                                <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-8">
                                <FormField
                                    control={profileForm.control}
                                    name="clinicName"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nome da Clínica</FormLabel>
                                        <FormControl>
                                        <Input placeholder="Nome da sua clínica" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={profileForm.control}
                                    name="cnpj"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>CNPJ</FormLabel>
                                        <FormControl>
                                            <Input placeholder="00.000.000/0000-00" {...field} onChange={handleCnpjChange} maxLength={18} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                        control={profileForm.control}
                                        name="email"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email de Contato</FormLabel>
                                            <FormControl>
                                            <Input placeholder="contato@clinica.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                        <FormField
                                        control={profileForm.control}
                                        name="phone"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Telefone</FormLabel>
                                            <FormControl>
                                            <Input placeholder="(99) 99999-9999" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                </div>
                                <FormField
                                    control={profileForm.control}
                                    name="street"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Endereço</FormLabel>
                                        <FormControl>
                                        <Input placeholder="Rua, Avenida, etc." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-3 gap-4">
                                    <FormField
                                        control={profileForm.control}
                                        name="city"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Cidade</FormLabel>
                                            <FormControl>
                                            <Input placeholder="Sua cidade" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={profileForm.control}
                                        name="state"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Estado</FormLabel>
                                            <FormControl>
                                            <Input placeholder="UF" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={profileForm.control}
                                        name="zip"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>CEP</FormLabel>
                                            <FormControl>
                                            <Input placeholder="00000-000" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                </div>
                                <Button type="submit">Salvar Alterações</Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="appearance" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Logo da Clínica</CardTitle>
                            <CardDescription>
                                Faça o upload da logo que será exibida nos seus relatórios.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                           <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-8">
                                {logoPreview && (
                                    <Image
                                        src={logoPreview}
                                        alt="Pré-visualização da logo"
                                        width={240}
                                        height={80}
                                        className="max-h-20 w-auto object-contain"
                                    />
                                )}
                                <Input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/png, image/jpeg, image/svg+xml"
                                    onChange={handleLogoChange}
                                />
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <Upload className="mr-2 h-4 w-4" />
                                    Escolher Arquivo
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    PNG, JPG ou SVG. Recomendado 300x100px.
                                </p>
                            </div>
                            <Button onClick={handleLogoSubmit}>Salvar Logo</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="security" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Alterar Senha</CardTitle>
                            <CardDescription>
                                Para sua segurança, recomendamos que você altere sua senha periodicamente.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...passwordForm}>
                                <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6">
                                    <FormField
                                        control={passwordForm.control}
                                        name="currentPassword"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Senha Atual</FormLabel>
                                                <FormControl>
                                                    <Input type="password" placeholder="Sua senha atual" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={passwordForm.control}
                                        name="newPassword"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Nova Senha</FormLabel>
                                                <FormControl>
                                                    <Input type="password" placeholder="Mínimo de 6 caracteres" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={passwordForm.control}
                                        name="confirmPassword"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Confirme a Nova Senha</FormLabel>
                                                <FormControl>
                                                    <Input type="password" placeholder="Repita a nova senha" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <Button type="submit">Alterar Senha</Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="users" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Gerenciamento de Usuários</CardTitle>
                            <CardDescription>
                                Adicione novos usuários e gerencie permissões de acesso ao sistema.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...userForm}>
                                <form onSubmit={userForm.handleSubmit(onUserSubmit)} className="space-y-6">
                                    <FormField
                                        control={userForm.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Nome Completo</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Nome do usuário" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={userForm.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Email de Acesso</FormLabel>
                                                <FormControl>
                                                    <Input type="email" placeholder="usuario@email.com" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={userForm.control}
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Senha</FormLabel>
                                                <FormControl>
                                                    <Input type="password" placeholder="Mínimo de 6 caracteres" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={userForm.control}
                                        name="role"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Função</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Selecione a função do usuário" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="admin">Administrador</SelectItem>
                                                        <SelectItem value="physiotherapist">Fisioterapeuta</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <Button type="submit">Criar Usuário</Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </main>
    )
}

    
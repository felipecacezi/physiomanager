import { Card, CardContent, CardHeader } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'avatar-1',
    name: 'Dr.ª Ana Costa',
    title: 'Fisioterapeuta',
    testimonial: 'O PhysioManager transformou a organização da minha clínica. O agendamento é intuitivo e o controle financeiro me poupa horas de trabalho.',
  },
  {
    id: 'avatar-2',
    name: 'Carlos Mendes',
    title: 'Gestor de Clínica',
    testimonial: 'Finalmente uma ferramenta que entende as necessidades de uma clínica de fisioterapia. A gestão de pacientes e o portal do terapeuta são fantásticos!',
  },
  {
    id: 'avatar-3',
    name: 'Juliana Pereira',
    title: 'Fisioterapeuta Autônoma',
    testimonial: 'Excelente! Consigo gerenciar meus atendimentos de qualquer lugar, pelo celular ou computador. Recomendo a todos os colegas de profissão.',
  },
];

const Testimonials = () => {
  const imagePlaceholders = {
    'avatar-1': PlaceHolderImages.find(img => img.id === 'avatar-1'),
    'avatar-2': PlaceHolderImages.find(img => img.id === 'avatar-2'),
    'avatar-3': PlaceHolderImages.find(img => img.id === 'avatar-3'),
  };

  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Amado por profissionais da saúde</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Veja o que nossos clientes dizem sobre como o PhysioManager melhorou a gestão de suas clínicas.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {testimonials.map((t) => {
            const avatar = imagePlaceholders[t.id as keyof typeof imagePlaceholders];
            return (
              <Card key={t.id} className="h-full flex flex-col justify-between">
                <CardContent className="pt-6">
                  <blockquote className="italic text-lg text-foreground">"{t.testimonial}"</blockquote>
                </CardContent>
                <CardHeader className="flex flex-row items-center gap-4 pt-4">
                  {avatar && (
                    <Image
                      src={avatar.imageUrl}
                      alt={`Avatar de ${t.name}`}
                      width={56}
                      height={56}
                      data-ai-hint={avatar.imageHint}
                      className="rounded-full h-14 w-14 object-cover"
                    />
                  )}
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.title}</p>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

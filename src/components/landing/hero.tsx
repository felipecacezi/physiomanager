import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                A gestão da sua clínica de fisioterapia, simplificada.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                O PhysioManager centraliza tudo o que você precisa: pacientes, agendamentos, finanças e evolução clínica. Foco no paciente, não na papelada.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="/signup">
                  Comece gratuitamente
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#features">
                  Ver funcionalidades
                </Link>
              </Button>
            </div>
          </div>
          {heroImage && (
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-20 rounded-3xl transform rotate-3 scale-105"></div>
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={800}
                data-ai-hint={heroImage.imageHint}
                className="mx-auto aspect-[3/2] overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;

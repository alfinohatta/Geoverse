import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Futuristic city with sustainable transport"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-20"
          data-ai-hint="futuristic city transport"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight text-foreground mb-4 animate-fade-in-down">
          The Future of Mobility is Here.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          At Geolah, we're not just moving people, we're building a sustainable, car-lite society with efficient, affordable, and accessible transportation for everyone. Witness our vision brought to life in a breathtaking, hyper-realistic 3D city view, where the complex road textures and the dynamic interplay of light and shadow create an unparalleled sense of depth and realism that feels truly immersive.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <a href="#services">Explore Services</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">Join Us</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

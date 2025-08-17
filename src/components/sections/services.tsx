import Image from 'next/image';
import { SectionTitle } from '@/components/section-title';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Car, Package } from 'lucide-react';

const services = [
  {
    icon: Car,
    title: 'Ride-Hailing',
    description: 'Connect effortlessly with drivers for safe, reliable, and sustainable rides 24/7. Your destination is just a tap away.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'futuristic car interior'
  },
  {
    icon: Package,
    title: 'Parcel Delivery',
    description: 'Fast, secure, and on-demand parcel delivery. We handle your items with care, ensuring they reach their destination promptly.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'delivery drone city'
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Services"
          subtitle="Providing seamless mobility and delivery solutions for a connected world. Each service is showcased through hyper-realistic 3D models with intricate, tangible textures and dynamic lighting, crafting a lifelike experience."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-lg">
              <CardHeader className="flex flex-row items-center gap-4 p-6">
                <div className="p-3 bg-accent/20 rounded-full">
                  <service.icon className="h-8 w-8 text-accent" />
                </div>
                <div>
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow flex flex-col">
                <CardDescription className="mb-4">{service.description}</CardDescription>
                <div className="aspect-video relative mt-auto rounded-md overflow-hidden">
                  <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      data-ai-hint={service.aiHint}
                    />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

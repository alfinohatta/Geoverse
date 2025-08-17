import Image from 'next/image';
import { SectionTitle } from '@/components/section-title';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Leaf, Shield } from 'lucide-react';

const vehicleCollection = [
  {
    name: 'GeoPod',
    type: 'Compact Electric',
    image: 'https://placehold.co/400x300.png',
    aiHint: 'compact electric car',
    features: ['100% Electric', 'City-Optimized', '2-Seater'],
  },
  {
    name: 'GeoCruiser',
    type: 'Comfort Hybrid',
    image: 'https://placehold.co/400x300.png',
    aiHint: 'modern hybrid sedan',
    features: ['Low Emissions', 'Spacious', '4-Seater'],
  },
  {
    name: 'GeoHaul',
    type: 'Electric Cargo Van',
    image: 'https://placehold.co/400x300.png',
    aiHint: 'electric cargo van',
    features: ['Zero Emissions', 'Large Capacity', 'Secure'],
  },
];

export function Collections() {
  return (
    <section id="collections" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Fleet Collection"
          subtitle="A diverse range of sustainable and efficient vehicles to meet every need. Discover our hyper-realistic 3D vehicle models below, where complex textures and advanced lighting effects converge to produce a stunningly lifelike and immersive presentation."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicleCollection.map((vehicle) => (
            <Card key={vehicle.name} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-lg flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{vehicle.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-video relative mb-4 rounded-md overflow-hidden">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    className="object-cover"
                    data-ai-hint={vehicle.aiHint}
                  />
                </div>
                <p className="text-sm text-muted-foreground">{vehicle.type}</p>
                <div className="flex justify-center gap-4 mt-4">
                  <div className="flex items-center gap-2 text-xs text-foreground"><Zap className="w-4 h-4 text-primary" />{vehicle.features[0]}</div>
                  <div className="flex items-center gap-2 text-xs text-foreground"><Leaf className="w-4 h-4 text-accent" />{vehicle.features[1]}</div>
                  <div className="flex items-center gap-2 text-xs text-foreground"><Shield className="w-4 h-4 text-primary" />{vehicle.features[2]}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { SectionTitle } from '@/components/section-title';

const partners = [
  {
    name: 'GreenTech Innovations',
    logo: 'https://placehold.co/200x100.png',
    aiHint: 'tech company logo',
    description: 'Pioneering the next generation of battery technology for our electric fleet.',
  },
  {
    name: 'CityLink Transit',
    logo: 'https://placehold.co/200x100.png',
    aiHint: 'transit authority logo',
    description: 'Integrating our services with public transport for seamless city-wide travel.',
  },
  {
    name: 'Sustainable Futures Fund',
    logo: 'https://placehold.co/200x100.png',
    aiHint: 'investment fund logo',
    description: 'Providing the capital to fuel our expansion and green initiatives.',
  },
  {
    name: 'Urban-E Mobility',
    logo: 'https://placehold.co/200x100.png',
    aiHint: 'scooter company logo',
    description: 'Our partner for last-mile solutions, offering e-scooter and bike integrations.',
  },
  {
    name: 'EcoLogistics',
    logo: 'https://placehold.co/200x100.png',
    aiHint: 'logistics company logo',
    description: 'Optimizing our parcel delivery routes for maximum efficiency and minimal carbon footprint.',
  },
  {
    name: 'Connect Community',
    logo: 'https://placehold.co/200x100.png',
    aiHint: 'community organization logo',
    description: 'Working with us to ensure our services are accessible and beneficial to all neighborhoods.',
  },
];

export function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Valued Partners"
          subtitle="We're proud to collaborate with leading organizations to build a better future for mobility. Each logo below is a testament to a shared vision, rendered in a hyper-realistic 3D space that underscores the depth of our partnerships."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex flex-col items-center justify-start grayscale hover:grayscale-0 transition-all duration-300">
              <Image
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={120}
                height={60}
                className="object-contain"
                data-ai-hint={partner.aiHint}
              />
              <p className="mt-4 text-sm font-semibold text-foreground">{partner.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

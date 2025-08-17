import { SectionTitle } from '@/components/section-title';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Sparkles } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Standard Ride',
    price: '$0.50',
    period: '/km',
    description: 'Experience our commitment to sustainable and efficient travel. A perfect blend of affordability and comfort for your daily commutes.',
    features: ['Eco-friendly Hybrid Vehicle', 'Real-time 3D Ride Tracking', '24/7 Rider Support', 'Community-Rated Drivers'],
    cta: 'Request a Ride',
    isFeatured: false,
  },
  {
    name: 'Premium Experience',
    price: '$0.90',
    period: '/km',
    description: 'Indulge in the pinnacle of modern travel. Our premium service offers unparalleled comfort and exclusive features, all in our luxury electric fleet.',
    features: ['Luxury Electric Vehicle', 'Priority Pickup & Dispatch', 'Enhanced In-Car Ambiance', 'Dedicated Concierge Line'],
    cta: 'Elevate Your Journey',
    isFeatured: true,
  },
  {
    name: 'GeoPass Subscription',
    price: '$29.99',
    period: '/month',
    description: 'Unlock the full Geoverse potential. Our monthly pass offers exclusive savings and perks for the frequent traveler and delivery user.',
    features: ['Unlimited Free Unlocks', '10% off all Rides & Deliveries', 'Exclusive Access to New Vehicles', 'Cancel Anytime'],
    cta: 'Become a Member',
    isFeatured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Find Your Perfect Plan"
          subtitle="Step into a new dimension of mobility with our transparent pricing. Each option is a gateway to a hyper-realistic travel experience, rendered with stunning 3D detail and lifelike textures. No hidden fees, ever."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`shadow-lg rounded-lg flex flex-col ${tier.isFeatured ? 'border-primary border-2 shadow-primary/20 transform scale-105' : 'hover:shadow-2xl transition-shadow duration-300'}`}>
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-primary">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
                <CardDescription className="px-4 pt-2 h-16">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                  {tier.isFeatured && <Sparkles className="mr-2 h-4 w-4" />}
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

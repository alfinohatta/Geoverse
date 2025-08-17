import Image from 'next/image';
import { SectionTitle } from '@/components/section-title';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const features = [
    "Sustainable Commuting Solutions",
    "24/7 On-Demand Services",
    "Community-Centric Connections",
    "Continuous Innovation & Safety",
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Geolah"
          subtitle="We are reimagining how we move, fostering deeper community connections and championing sustainability."
        />
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              At Geolah, we believe that sustainable travel is more than just a vision—it's a necessity. Our mission is to transform daily commuting and build a safer, car-lite society, where transportation is efficient, affordable, and accessible to all.
            </p>
            <p className="text-muted-foreground leading--relaxed">
              As an innovative technology company at the forefront of mobility, we are dedicated to making travel more sustainable and enhancing the overall experience for everyone. Explore a stunningly realistic 3D animation of our team collaborating, where the complex textures of materials and lifelike lighting create a deeply immersive experience.
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent" />
                  <span className="font-medium text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Card className="overflow-hidden shadow-2xl rounded-lg transform hover:scale-105 transition-transform duration-300">
              <CardContent className="p-0">
                <Image
                  src="https://placehold.co/800x600.png"
                  alt="Team of Geolah innovators collaborating"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  data-ai-hint="team collaboration office"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

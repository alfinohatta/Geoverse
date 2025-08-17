import Image from 'next/image';
import { SectionTitle } from '@/components/section-title';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin } from 'lucide-react';

const events = [
  {
    title: 'Green Mobility Summit',
    date: 'October 25, 2024',
    location: 'Virtual Event',
    description: 'Join industry pioneers and sustainability experts in a hyper-realistic virtual conference hall. We will unveil groundbreaking technologies and discuss how to collectively build a greener, more connected urban future. An immersive 3D experience awaits.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'conference stage presentation',
  },
  {
    title: 'Community Day & EV Showcase',
    date: 'November 12, 2024',
    location: 'Central City Park',
    description: 'Bring your family for a day of fun, food, and innovation. Get behind the wheel of our latest EV models in a stunningly realistic 3D vehicle showcase, enjoy interactive exhibits, and meet the passionate team dedicated to transforming your city\'s mobility.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'outdoor festival event',
  },
];

export function Events() {
  return (
    <section id="events" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Events & Community"
          subtitle="Connecting with our community and shaping the conversation around sustainable mobility."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <Card key={event.title} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-lg flex flex-col">
              <CardContent className="p-0">
                <div className="aspect-video relative">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    data-ai-hint={event.aiHint}
                  />
                </div>
              </CardContent>
              <CardHeader>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {event.date}</div>
                  <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {event.location}</div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardContent>
                <Button variant="outline">Register Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

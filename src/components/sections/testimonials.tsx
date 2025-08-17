import { SectionTitle } from '@/components/section-title';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'David C.',
    role: 'Urban Photographer',
    quote: "Geoverse isn't just a ride; it's a new perspective on the city. The quiet electric vehicles let me capture the urban landscape without disruption. The app's 3D ride tracking is so precise, it feels like navigating a digital twin of the metropolis.",
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'male urban photographer',
  },
  {
    name: 'Maria G.',
    role: 'Event Coordinator',
    quote: "Coordinating city-wide events is chaotic. The parcel delivery service has been a game-changer. I send urgent materials and watch their journey in a stunningly realistic 3D interface. It’s not just delivery; it’s peace of mind.",
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'female event planner',
  },
  {
    name: 'Alex P.',
    role: 'University Researcher',
    quote: "Juggling research and teaching is demanding. The GeoPass subscription is brilliant—I save money, and the seamless experience across rides and deliveries simplifies my life. It's the integrated, forward-thinking solution I needed.",
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'person in a library',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="What Our Users Say"
          subtitle="Discover authentic stories from our vibrant community, visualized through hyper-realistic 3D avatars. Each testimonial is a window into a user's world, rendered with complex textures and lifelike lighting that create a deeply personal and immersive narrative."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-lg flex flex-col">
              <CardContent className="p-6 flex-grow">
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
              </CardContent>
              <CardHeader className="flex-row items-center gap-4 pt-0">
                 <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

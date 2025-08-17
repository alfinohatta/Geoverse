import { SectionTitle } from '@/components/section-title';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const jobOpenings = [
  {
    title: 'Senior Software Engineer, Mobility',
    location: 'Remote',
    department: 'Engineering',
    description: 'Build the core of our sustainable transportation network. You will design and implement scalable backend systems that optimize routes, manage our electric fleet, and deliver a seamless experience to millions of users.'
  },
  {
    title: 'Product Manager, Rider Experience',
    location: 'New York, NY',
    department: 'Product',
    description: 'Define the future of urban travel from the user\'s perspective. You will own the rider-facing app experience, from the initial 3D map interaction to the final rating, ensuring every journey is intuitive and delightful.'
  },
  {
    title: 'Data Scientist, Route Optimization',
    location: 'San Francisco, CA',
    department: 'Data Science',
    description: 'Leverage machine learning and our rich geospatial data to create the most efficient and eco-friendly routing algorithms on the planet. Your work will directly reduce emissions and congestion in our cities.'
  },
];

export function Careers() {
  return (
    <section id="careers" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Join Our Team"
          subtitle="Are you a natural innovator? A problem-solver eager to shape the future of mobility? If you're ready to make a real impact, we’d love to hear from you."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-lg flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{job.title}</CardTitle>
                <CardDescription>{job.department} &middot; {job.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

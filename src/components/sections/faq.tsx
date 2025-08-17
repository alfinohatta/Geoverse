"use client"

import { SectionTitle } from '@/components/section-title';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'How is Geolah different from other ride-hailing services?',
    answer: 'Our primary focus is on sustainability and community. We heavily invest in electric and hybrid vehicles, optimize routes to reduce emissions, and partner with local communities to create a positive impact. Our goal is a car-lite society for everyone.'
  },
  {
    question: 'What is the GeoPass Subscription and what are the benefits?',
    answer: "The GeoPass Subscription is our premium membership that unlocks exclusive perks. For a flat monthly fee, members receive benefits like unlimited free unlocks on our vehicles, a 10% discount on all rides and deliveries, early access to our newest vehicle models, and the flexibility to cancel anytime. It's designed for our most frequent users to maximize savings and convenience."
  },
  {
    question: 'What safety measures are in place for riders and drivers?',
    answer: 'Safety is our top priority. All drivers undergo rigorous background checks and vehicle inspections. Our app includes features like ride tracking, an emergency SOS button, and 24/7 support. We are constantly updating our safety protocols to ensure peace of mind.'
  },
  {
    question: 'How does the parcel delivery service work?',
    answer: 'Simply select "Parcel Delivery" in the Geoverse app, enter the pickup and drop-off locations, and provide details about your item. A nearby driver will be dispatched to handle your delivery. You can track its progress in real-time from start to finish.'
  },
  {
    question: 'How do you ensure my data is kept private and secure?',
    answer: 'We are committed to protecting your privacy. We use end-to-end encryption for all personal data and ride information. Our privacy policy is transparent, and we never sell your data to third parties. You have full control over your information within the app settings.'
  },
  {
    question: 'What areas do you operate in?',
    answer: 'We are rapidly expanding! Currently, we operate in major metropolitan areas. You can check the app for a full list of cities and service zones. We are adding new locations every month.'
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Have questions? We have answers. If you can't find what you're looking for, feel free to contact us."
        />
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

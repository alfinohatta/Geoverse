"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/app/actions";
import { SectionTitle } from "@/components/section-title";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    const result = await submitContactForm(data);
    if (result.success) {
      toast({
        title: "Message Sent!",
        description: result.message,
      });
      form.reset();
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Get In Touch"
          subtitle="We'd love to hear from you. Whether you have a question, feedback, or a partnership proposal, reach out to us."
        />
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
             <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <Mail className="h-8 w-8 text-primary mt-1"/>
                  <div>
                    <h3 className="text-lg font-semibold font-headline">Email Us</h3>
                    <p className="text-muted-foreground">For press, partnerships, and general inquiries, our team is ready to assist you.</p>
                    <a href="mailto:hello@geoverse.com" className="text-primary hover:underline">hello@geoverse.com</a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <Phone className="h-8 w-8 text-primary mt-1"/>
                  <div>
                    <h3 className="text-lg font-semibold font-headline">Call Us</h3>
                    <p className="text-muted-foreground">For immediate assistance with rides or deliveries, our 24/7 support line is here for you.</p>
                    <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <MapPin className="h-8 w-8 text-primary mt-1"/>
                  <div>
                    <h3 className="text-lg font-semibold font-headline">Visit Our HQ</h3>
                    <p className="text-muted-foreground">Experience our innovation hub. We welcome visitors by appointment only.</p>
                    <p className="text-foreground">123 Mobility Avenue, Suite 100<br/>Innovate City, 90210</p>
                  </div>
                </CardContent>
              </Card>
          </div>
          <div>
            <Card className="p-6 sm:p-8 shadow-lg rounded-lg">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Tell us how we can help..." {...field} rows={5} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

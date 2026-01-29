import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema } from "@shared/schema";
import { useContactForm } from "@/hooks/use-store";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

// Schema for the form (client-side validation matching server schema)
const contactSchema = insertMessageSchema.extend({
  email: z.string().email("Inserisci un'email valida"),
  message: z.string().min(10, "Il messaggio deve essere di almeno 10 caratteri"),
  name: z.string().min(2, "Il nome è troppo corto")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const mutation = useContactForm();
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />

      {/* Header */}
      <div className="bg-primary pt-32 pb-16 text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            Contattaci
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto text-xl md:text-2xl">
            Siamo a tua disposizione per qualsiasi informazione sui nostri prodotti o servizi
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-display font-bold text-primary mb-8">Informazioni di Contatto</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary mb-1">Dove Siamo</h3>
                  <p className="text-muted-foreground">Corso Vercelli, 164<br />10015 Ivrea (TO), Italia</p>
                  <a 
                    href="https://goo.gl/maps/xyz" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-accent hover:underline text-sm mt-2 inline-block"
                  >
                    Vedi su Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg text-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary mb-1">Telefono</h3>
                  <p className="text-muted-foreground mb-1">Per info e ordini:</p>
                  <a href="tel:+390125281798" className="text-lg font-semibold hover:text-accent transition-colors">
                    +39 0125 281798
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg text-accent">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary mb-1">Orari di Apertura</h3>
                  <div className="grid grid-cols-2 gap-x-8 text-muted-foreground">
                    <div>
                      <span className="block font-medium text-foreground">Lun - Ven</span>
                      <span>09:00 - 12:30</span><br/>
                      <span>15:30 - 19:30</span>
                    </div>
                    <div>
                      <span className="block font-medium text-foreground">Sabato</span>
                      <span>09:00 - 12:30</span><br/>
                      <span>15:30 - 19:30</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-10 h-64 bg-secondary/50 rounded-2xl overflow-hidden border border-border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2794.6659725838426!2d7.8833333!3d45.4666667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478885b52a7c4a1b%3A0x1c34567890abcdef!2sCorso%20Vercelli%2C%20164%2C%2010015%20Ivrea%20TO%2C%20Italy!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                title="Map Location"
              ></iframe>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.4 }}
             className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-border/50"
          >
            <h2 className="text-2xl font-display font-bold text-primary mb-6">Inviaci un Messaggio</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome Completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Mario Rossi" {...field} className="bg-background" />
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="mario@email.com" {...field} className="bg-background" />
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
                      <FormLabel>Messaggio</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Come possiamo aiutarti?" 
                          className="min-h-[150px] bg-background resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full text-lg h-12" 
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Invio in corso..." : "Invia Messaggio"}
                </Button>
              </form>
            </Form>
          </motion.div>

        </div>
      </div>

      <Footer />
    </div>
  );
}

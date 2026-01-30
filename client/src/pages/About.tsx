import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, Trophy, Users, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />

      {/* Hero */}
      <div className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/arance.jpg')" }}></div>
        <div className="absolute inset-0 bg-primary/70"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">La Nostra Storia</h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Da anni portiamo a Ivrea la cultura del vero caffè italiano, selezionando con cura ogni singolo prodotto per i nostri clienti.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
               {/* Coffee pouring stock photo */}
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&auto=format&fit=crop&q=80" 
                alt="Coffee Pouring" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="md:w-1/2">
              <span className="text-accent font-bold tracking-widest uppercase text-sm mb-2 block">Chi Siamo</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Passione per il Caffè</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Cafferri Store Ivrea nasce dalla passione per una delle tradizioni italiane più amate: il caffè. Situati nel cuore di Ivrea, siamo diventati un punto di riferimento per chi non si accontenta di un caffè qualunque.
                </p>
                <p>
                  Non siamo solo un negozio, ma un luogo di incontro e di scoperta. Offriamo consulenza personalizzata per aiutarti a scegliere la miscela perfetta o la macchina più adatta alle tue esigenze.
                </p>
                <p>
                  La nostra forza risiede nella qualità del servizio e nella vasta gamma di prodotti: dalle cialde compatibili ai grani pregiati, fino all'assistenza tecnica specializzata.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-primary mb-4">I Nostri Valori</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Passione", text: "Mettiamo il cuore in tutto ciò che facciamo, dalla selezione alla vendita." },
              { icon: CheckCircle2, title: "Qualità", text: "Solo prodotti certificati e di alta gamma per garantire il gusto migliore." },
              { icon: Users, title: "Community", text: "Un rapporto diretto e di fiducia con ogni nostro cliente." },
              { icon: Trophy, title: "Eccellenza", text: "Puntiamo sempre al massimo per offrire un servizio impeccabile." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-border hover:shadow-md transition-all text-center"
              >
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-display">{item.title}</h3>
                <p className="text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

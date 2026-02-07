import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Coffee, Award, Truck, MapPin, Star } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  // Static content for demonstration, dynamic products would come from useProducts hook
  const featuredCategories = [
    {
      title: "Caffè in Grani & Macinato",
      description: "Una selezione delle migliori miscele in grani e macinato fresco per un espresso perfetto come al bar.",
      image: "/beans.jpg",
      category: "Miscela"
    },
    {
      title: "Cialde & Capsule",
      description: "Ampia scelta di cialde e capsule compatibili con le macchine più diffuse: Nespresso, Lavazza, Dolce Gusto.",
      image: "/capsules.jpg",
      category: "Monoporzione"
    },
    {
      title: "Macchine & Assistenza",
      description: "Vendita e assistenza specializzata per le principali macchine del caffè in commercio.",
      image: "/machines.jpg",
      category: "Attrezzatura"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Coffee beans background with overlay */}
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&auto=format&fit=crop&q=80" 
            alt="Coffee Hero" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-20 text-center px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-sm tracking-widest uppercase mb-6 backdrop-blur-md">
              Benvenuti da Cafferri
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight text-shadow-lg">
              L'eccellenza del caffè <br />
              <span className="text-accent italic">a casa tua</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Scopri la nostra selezione premium di cialde, capsule e caffè in grani.<br />
              Gusto autentico, servizio personalizzato.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-lg shadow-lg hover:shadow-accent/25" asChild>
                <Link href="/prodotti">Scopri i Prodotti</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary rounded-full px-8 h-14 text-lg backdrop-blur-sm" asChild>
                <Link href="/contatti">Vienici a Trovare</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-accent rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features / Why Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Perché Scegliere Cafferri</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-lg">
              La nostra passione per il caffè si riflette nella qualità dei prodotti e nell'attenzione che dedichiamo ad ogni cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Qualità Certificata",
                desc: "Selezioniamo solo i migliori marchi e le miscele più pregiate per garantirti un'esperienza unica."
              },
              {
                icon: MapPin,
                title: "Degustazione in Loco",
                desc: "Vieni a trovarci nel nostro store a Ivrea per assaporare le novità prima di acquistarle."
              },
              {
                icon: Truck,
                title: "Servizio Completo",
                desc: "Dalla vendita di caffè all'assistenza per la tua macchina, siamo il tuo punto di riferimento."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-background p-8 rounded-2xl border border-border/50 hover:border-accent/30 transition-all hover:shadow-lg group text-center"
              >
                <div className="bg-secondary w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Categories */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Le Nostre Categorie</h2>
              <p className="text-muted-foreground max-w-xl">
                Esplora la nostra vasta gamma di prodotti pensati per ogni tipo di esigenza e gusto.
              </p>
            </div>
            <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white" asChild>
              <Link href="/prodotti">Vedi Tutto il Catalogo</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCategories.map((cat, idx) => (
              <ProductCard 
                key={idx}
                {...cat}
                delay={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / Social Proof */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/coffee.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <div className="flex justify-center mb-8">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
          </div>
          <blockquote className="text-2xl md:text-4xl font-display font-medium leading-tight mb-8 max-w-4xl mx-auto">
            "Negozio molto fornito, personale gentile e competente."
          </blockquote>
          <p className="text-white/70 text-lg italic mb-8 max-w-2xl mx-auto">
            "Sempre disponibile e attento, lavora con passione e grande precisione."
          </p>
          <div className="flex flex-col items-center">
            <p className="font-bold text-lg">Punteggio 4.5/5</p>
            <p className="text-white/60 text-sm">22 recensioni su Google Maps</p>
          </div>
        </div>
      </section>

      {/* CTA / Location Teaser */}
      <section className="py-0 flex flex-col md:flex-row">
        <div className="md:w-1/2 h-[400px] md:h-auto relative min-h-[400px]">
           {/* Store interior stock photo */}
          <img 
            src="/hero.jpg" 
            alt="Cafferri Store" 
            className="absolute inset-0 w-full h-full object-contain bg-secondary"
          />
        </div>
        <div className="md:w-1/2 bg-background p-12 md:p-24 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Vienici a Trovare</h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Siamo a Ivrea in Corso Vercelli 164. <br />
            Ti aspettiamo per farti degustare le nostre migliori miscele e consigliarti la soluzione perfetta per i tuoi gusti.
          </p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-foreground">Indirizzo</span>
                <span className="text-muted-foreground">Corso Vercelli, 164, Ivrea TO</span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-foreground">Degustazione</span>
                <span className="text-muted-foreground">Disponibile in store</span>
              </div>
            </li>
          </ul>
          <Button size="lg" className="self-start" asChild>
            <Link href="/contatti">Contattaci Ora</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

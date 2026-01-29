import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useProducts } from "@/hooks/use-store";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Products() {
  const { data: products, isLoading } = useProducts();

  const staticProducts = [
    {
      name: "Miscela Oro",
      description: "Un gusto morbido e delicato, perfetto per chi ama il caffè dolce e aromatico. Disponibile in grani e macinato.",
      imageUrl: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=800&auto=format&fit=crop&q=60",
      category: "Caffè"
    },
    {
      name: "Capsule Intenso",
      description: "Corpo pieno e gusto deciso. La scelta ideale per una carica di energia al mattino. Compatibili Nespresso.",
      imageUrl: "https://images.unsplash.com/photo-1571314963384-06788b770519?w=800&auto=format&fit=crop&q=60",
      category: "Capsule"
    },
    {
      name: "Kit Degustazione",
      description: "Una selezione delle nostre migliori varietà per scoprire il tuo preferito. Include 50 cialde miste.",
      imageUrl: "https://images.unsplash.com/photo-1621255531952-45e776999742?w=800&auto=format&fit=crop&q=60",
      category: "Cialde"
    },
    {
      name: "Macchina Espresso Pro",
      description: "Macchina professionale per uso domestico. Design compatto e prestazioni da bar.",
      imageUrl: "https://images.unsplash.com/photo-1599523293026-c2776369527e?w=800&auto=format&fit=crop&q=60",
      category: "Macchine"
    },
    {
      name: "Arabica 100%",
      description: "Pregiata selezione di Arabica proveniente dal Sud America. Note fruttate e floreali.",
      imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=60",
      category: "Caffè"
    },
    {
      name: "Decaffeinato Naturale",
      description: "Tutto il gusto del vero espresso, senza caffeina. Processo di decaffeinizzazione ad acqua.",
      imageUrl: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800&auto=format&fit=crop&q=60",
      category: "Capsule"
    }
  ];

  const displayProducts = (products && products.length > 0) ? products : staticProducts;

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
            I Nostri Prodotti
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 max-w-2xl mx-auto text-xl md:text-2xl"
          >
            Dalle miscele più pregiate alle macchine più performanti. Tutto ciò che serve per un <span className="font-display italic">caffè perfetto</span>
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-secondary/50 p-1 rounded-full border border-border">
              <TabsTrigger value="all" className="rounded-full px-6 data-[state=active]:bg-white data-[state=active]:text-primary">Tutti</TabsTrigger>
              <TabsTrigger value="caffe" className="rounded-full px-6 data-[state=active]:bg-white data-[state=active]:text-primary">Caffè</TabsTrigger>
              <TabsTrigger value="capsule" className="rounded-full px-6 data-[state=active]:bg-white data-[state=active]:text-primary">Capsule & Cialde</TabsTrigger>
              <TabsTrigger value="macchine" className="rounded-full px-6 data-[state=active]:bg-white data-[state=active]:text-primary">Macchine</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {isLoading ? (
                [...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-64 w-full rounded-2xl" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ))
              ) : (
                displayProducts.map((product, idx) => (
                  <ProductCard 
                    key={idx}
                    title={product.name}
                    description={product.description}
                    image={product.imageUrl}
                    category={product.category}
                    delay={idx % 3}
                  />
                ))
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="caffe" className="mt-0">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProducts
                  .filter(p => p.category.toLowerCase().includes('caffè') || p.category.toLowerCase().includes('beans'))
                  .map((product, idx) => (
                    <ProductCard key={idx} title={product.name} description={product.description} image={product.imageUrl} category={product.category} />
                ))}
             </div>
          </TabsContent>

          {/* Other tabs would be similar logic */}
          <TabsContent value="capsule" className="mt-0">
            <div className="space-y-12">
              {/* Featured Capsule & Cialde Boxes Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Capsule Box */}
                <div className="bg-secondary rounded-2xl overflow-hidden">
                  <div className="h-48">
                    <img 
                      src="https://images.unsplash.com/photo-1571314963384-06788b770519?w=800&auto=format&fit=crop&q=60" 
                      alt="Capsule Compatibili" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-primary mb-2">Capsule compatibili</h3>
                    <p className="text-muted-foreground">Ampia scelta di capsule compatibili Nespresso, Lavazza e Dolce Gusto.</p>
                  </div>
                </div>

                {/* Cialde Box */}
                <div className="bg-secondary rounded-2xl overflow-hidden">
                  <div className="h-48">
                    <img 
                      src="/cialde.jpg" 
                      alt="Cialde Compostabili" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-primary mb-2">Cialde compostabili delle migliori marche</h3>
                    <p className="text-muted-foreground">Cialde ESE 44mm biodegradabili. Il gusto autentico del vero espresso italiano.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProducts
                  .filter(p => p.category.toLowerCase().includes('capsule') || p.category.toLowerCase().includes('cialde'))
                  .map((product, idx) => (
                    <ProductCard key={idx} title={product.name} description={product.description} image={product.imageUrl} category={product.category} />
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="macchine" className="mt-0">
            <div className="space-y-12">
              {/* Featured Machine Section */}
              <div className="bg-secondary rounded-2xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="h-64 md:h-80">
                    <img 
                      src="/frog-machine.jpg" 
                      alt="Macchina Frog per Cialde" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-4">Macchine per Cialde FROG</h3>
                    <p className="text-muted-foreground text-lg">Design italiano iconico e prestazioni professionali. La macchina FROG per cialde ESE è sinonimo di qualità, affidabilità e un caffè sempre perfetto.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProducts
                  .filter(p => p.category.toLowerCase().includes('macchine'))
                  .map((product, idx) => (
                    <ProductCard key={idx} title={product.name} description={product.description} image={product.imageUrl} category={product.category} />
                ))}
              </div>
            </div>
          </TabsContent>

        </Tabs>
      </div>

      <Footer />
    </div>
  );
}

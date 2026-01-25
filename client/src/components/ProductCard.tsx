import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  category: string;
  delay?: number;
}

export function ProductCard({ title, description, image, category, delay = 0 }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50 flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
          {category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
          ))}
        </div>
        
        <h3 className="text-xl font-bold font-display mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">
          {description}
        </p>
        
        <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-all border-primary/20">
          <Link href="/contatti">
            Richiedi Info <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}

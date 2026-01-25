import { Link } from "wouter";
import { Facebook, Instagram, MapPin, Phone, Clock, Coffee } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img 
                src="/logo.jpg" 
                alt="Cafferri Logo" 
                className="h-12 w-12 rounded-full object-cover bg-white p-1"
              />
              <span className="text-2xl font-bold font-display">Cafferri Store</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              L'eccellenza del caffè a casa tua. Vendita di cialde, capsule, grani e macinato delle migliori miscele.
            </p>
            <div className="flex gap-4 pt-2">
              <a 
                href="https://www.facebook.com/CapsuleIvrea/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/cafferri_ivrea/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold font-display mb-6 text-white">Esplora</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/prodotti" className="text-primary-foreground/80 hover:text-accent transition-colors">I Nostri Prodotti</Link>
              </li>
              <li>
                <Link href="/chi-siamo" className="text-primary-foreground/80 hover:text-accent transition-colors">Chi Siamo</Link>
              </li>
              <li>
                <Link href="/contatti" className="text-primary-foreground/80 hover:text-accent transition-colors">Contatti</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold font-display mb-6 text-white">Contattaci</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">Corso Vercelli, 164<br />10015 Ivrea TO, Italia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a href="tel:+390125281798" className="text-primary-foreground/80 hover:text-white transition-colors">
                  +39 0125 281798
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-bold font-display mb-6 text-white">Orari</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div className="text-primary-foreground/80">
                  <p className="font-semibold text-white">Lunedì - Venerdì</p>
                  <p>09:00 - 12:30</p>
                  <p>15:30 - 19:30</p>
                </div>
              </li>
              <li className="flex items-start gap-3 mt-2">
                <div className="w-5 shrink-0" />
                <div className="text-primary-foreground/80">
                  <p className="font-semibold text-white">Sabato</p>
                  <p>09:00 - 12:30</p>
                  <p>15:30 - 19:30</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Cafferri Store Ivrea. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}

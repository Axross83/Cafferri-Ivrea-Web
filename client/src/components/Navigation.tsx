import { Link, useLocation } from "wouter";
import { Coffee, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/prodotti", label: "Prodotti" },
    { href: "/chi-siamo", label: "Chi Siamo" },
    { href: "/contatti", label: "Contatti" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-3 border-b border-primary/10"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-full transition-transform group-hover:scale-110">
            <Coffee className="h-6 w-6" />
          </div>
          <span className={`text-2xl font-bold font-display tracking-tight transition-colors ${isScrolled ? "text-primary" : "text-white"}`}>
            Cafferri<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent uppercase tracking-wider ${
                location === link.href
                  ? "text-accent font-bold"
                  : isScrolled
                  ? "text-foreground"
                  : "text-white/90"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button 
            variant={isScrolled ? "default" : "secondary"}
            className="rounded-full px-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            asChild
          >
            <Link href="/contatti">Prenota Degustazione</Link>
          </Button>
        </nav>

        {/* Mobile Nav */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className={isScrolled ? "text-primary" : "text-white"}>
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-background border-l-primary/10">
            <div className="flex flex-col gap-8 mt-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground p-2 rounded-full">
                  <Coffee className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold font-display text-primary">Cafferri Store</span>
              </div>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-lg font-medium transition-colors hover:text-accent ${
                      location === link.href ? "text-primary font-bold" : "text-muted-foreground"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto">
                <p className="text-xs text-muted-foreground text-center">
                  Corso Vercelli, 164<br />
                  10015 Ivrea TO, Italia
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

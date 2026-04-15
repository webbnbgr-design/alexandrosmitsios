import { motion } from 'motion/react';
import { 
  Scale, 
  Gavel, 
  Building2, 
  Phone, 
  MapPin, 
  Mail, 
  Star, 
  ChevronRight,
  Menu,
  X,
  Award
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Αρχική', href: '#home' },
    { name: 'Τομείς Δικαίου', href: '#expertise' },
    { name: 'Το Γραφείο', href: '#office' },
    { name: 'Κριτικές', href: '#reviews' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  const expertise = [
    {
      title: 'Ποινικό Δίκαιο',
      description: 'Εξειδικευμένη υπεράσπιση σε όλα τα στάδια της ποινικής διαδικασίας, από την προδικασία έως το ακροατήριο.',
      icon: Gavel,
    },
    {
      title: 'Αστικό & Εμπορικό Δίκαιο',
      description: 'Πλήρης νομική υποστήριξη σε υποθέσεις οικογενειακού, κληρονομικού, ενοχικού και εμπορικού δικαίου.',
      icon: Scale,
    },
    {
      title: 'Υποθέσεις Αρείου Πάγου',
      description: 'Σύνταξη και υποστήριξη αναιρέσεων ενώπιον του Ανωτάτου Δικαστηρίου με πολυετή εμπειρία.',
      icon: Award,
    },
  ];

  const reviews = [
    {
      name: 'Ιωάννης Κ.',
      text: 'Εξαιρετικός επαγγελματίας με βαθιά γνώση του αντικειμένου. Η εκπροσώπηση στον Άρειο Πάγο ήταν άψογη.',
      rating: 5,
    },
    {
      name: 'Μαρία Π.',
      text: 'Συνέπεια και αποτελεσματικότητα. Ένιωσα ασφάλεια από την πρώτη στιγμή της συνεργασίας μας.',
      rating: 5,
    },
    {
      name: 'Γεώργιος Λ.',
      text: 'Ένας δικηγόρος με κύρος και ήθος. Τον συστήνω ανεπιφύλακτα για δύσκολες νομικές υποθέσεις.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen selection:bg-burgundy selection:text-white">
      {/* Navigation */}
      <header 
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-paper/90 backdrop-blur-md border-charcoal/10 py-3" 
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-charcoal">
              ΑΛΕΞΑΝΔΡΟΣ ΜΗΤΣΙΟΣ
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-burgundy font-semibold">
              Δικηγόρος παρ' Αρείω Πάγω
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-medium text-charcoal/70 hover:text-burgundy transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:6972223867"
              className="bg-charcoal text-white px-5 py-2 text-xs uppercase tracking-widest hover:bg-burgundy transition-all duration-300"
            >
              ΚΛΗΣΗ
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-charcoal"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-paper border-b border-charcoal/10 absolute w-full left-0 px-6 py-8 flex flex-col space-y-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-sm uppercase tracking-widest font-medium text-charcoal"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:6972223867"
              className="bg-burgundy text-white py-3 text-center text-xs uppercase tracking-widest"
            >
              ΚΛΗΣΗ: 697 222 3867
            </a>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
            alt="Legal Library"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block mb-4 px-4 py-1 border border-bronze/30 text-bronze text-[10px] uppercase tracking-[0.3em] font-bold">
              Καρδίτσα • Αθήνα
            </span>
            <h1 className="text-5xl md:text-8xl text-white mb-6 leading-[0.9] tracking-tight text-balance">
              Νομική Υπεράσπιση στο <span className="text-bronze italic">Υψηλότερο</span> Επίπεδο
            </h1>
            <p className="text-paper/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Εμπειρία, Συνέπεια, Αποτελεσματικότητα. Εξειδικευμένη νομική εκπροσώπηση ενώπιον του Αρείου Πάγου και όλων των βαθμίδων της δικαιοσύνης.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#expertise" 
                className="w-full sm:w-auto bg-bronze text-white px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-charcoal transition-all duration-500"
              >
                Υπηρεσίες
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto border border-white/30 text-white px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-white/10 transition-all duration-500"
              >
                Επικοινωνία
              </a>
            </div>
          </motion.div>
        </div>

      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-burgundy text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">
                Εξειδίκευση
              </span>
              <h2 className="text-4xl md:text-6xl text-charcoal leading-tight">
                Τομείς Νομικής <br /> <span className="italic text-burgundy">Δραστηριότητας</span>
              </h2>
            </div>
            <div className="h-px flex-1 bg-charcoal/10 hidden md:block mb-6 mx-12"></div>
            <p className="text-charcoal/60 max-w-xs text-sm leading-relaxed">
              Παροχή ολοκληρωμένων νομικών υπηρεσιών με έμφαση στην ποιότητα και την εξατομικευμένη προσέγγιση κάθε υπόθεσης.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {expertise.map((item, index) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group p-8 border border-charcoal/5 hover:border-burgundy/20 transition-all duration-500 bg-paper/30"
              >
                <div className="w-14 h-14 bg-charcoal text-white flex items-center justify-center mb-8 group-hover:bg-burgundy transition-colors duration-500">
                  <item.icon size={24} />
                </div>
                <h3 className="text-2xl mb-4 text-charcoal group-hover:text-burgundy transition-colors">
                  {item.title}
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Office Section */}
      <section id="office" className="py-32 bg-paper relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1000" 
                alt="Office Detail"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-burgundy/20 -z-10 hidden md:block"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-burgundy/5 -z-10 hidden md:block"></div>
          </div>

          <div>
            <span className="text-burgundy text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">
              Το Γραφείο
            </span>
            <h2 className="text-4xl md:text-6xl text-charcoal mb-8 leading-tight">
              Πολυετής Παρουσία <br /> στην <span className="italic text-burgundy">Καρδίτσα</span>
            </h2>
            <div className="space-y-6 text-charcoal/70 leading-relaxed font-light">
              <p>
                Το δικηγορικό γραφείο του Αλέξανδρου Μήτσιου λειτουργεί με γνώμονα την υπεράσπιση των δικαιωμάτων των πολιτών στο ανώτατο επίπεδο.
              </p>
              <p>
                Με έδρα την Καρδίτσα, στην οδό Ανδρέα Παπανδρέου 26 (3ος όροφος), το γραφείο μας παρέχει νομικές συμβουλές και εκπροσώπηση σε όλη την επικράτεια, με ιδιαίτερη εξειδίκευση στις υποθέσεις που άγονται ενώπιον του Αρείου Πάγου.
              </p>
              <p>
                Η εμπειρία μας στο Ποινικό και Αστικό Δίκαιο εγγυάται τη σοβαρή και υπεύθυνη διαχείριση κάθε νομικού ζητήματος, με απόλυτη εχεμύθεια και επαγγελματισμό.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-charcoal/10 pt-12">
              <div>
                <span className="text-3xl font-serif text-charcoal block mb-1">25+</span>
                <span className="text-[10px] uppercase tracking-widest text-charcoal/50">Έτη Εμπειρίας</span>
              </div>
              <div>
                <span className="text-3xl font-serif text-charcoal block mb-1">1000+</span>
                <span className="text-[10px] uppercase tracking-widest text-charcoal/50">Υποθέσεις</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-bronze text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">
              Μαρτυρίες
            </span>
            <h2 className="text-4xl md:text-6xl mb-6">
              Τι λένε οι <span className="italic text-bronze">Εντολείς</span> μας
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div 
                key={review.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 p-10 border border-white/10 relative"
              >
                <div className="flex mb-6 text-bronze">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className="mr-1" />
                  ))}
                </div>
                <p className="text-paper/70 italic mb-8 leading-relaxed font-light">
                  "{review.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-8 h-px bg-bronze mr-4"></div>
                  <span className="text-xs uppercase tracking-widest font-bold">
                    {review.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <span className="text-burgundy text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">
                Επικοινωνία
              </span>
              <h2 className="text-4xl md:text-6xl text-charcoal mb-10 leading-tight">
                Είμαστε στη <br /> <span className="italic text-burgundy">Διάθεσή</span> σας
              </h2>
              
              <div className="space-y-10">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-paper flex items-center justify-center text-burgundy mr-6 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-charcoal mb-2">Διεύθυνση</h4>
                    <p className="text-charcoal/60 text-sm">Ανδρέα Παπανδρέου 26, 3ος όροφος<br />Καρδίτσα, Τ.Κ. 43100</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-paper flex items-center justify-center text-burgundy mr-6 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-charcoal mb-2">Τηλέφωνο</h4>
                    <a href="tel:6972223867" className="text-charcoal/60 text-sm hover:text-burgundy transition-colors">697 222 3867</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-paper flex items-center justify-center text-burgundy mr-6 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-charcoal mb-2">Email</h4>
                    <p className="text-charcoal/60 text-sm">alexandrosmhtsios@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-16">
                <a 
                  href="tel:6972223867"
                  className="inline-flex items-center bg-burgundy text-white px-10 py-5 text-xs uppercase tracking-[0.2em] font-bold hover:bg-charcoal transition-all duration-500"
                >
                  <Phone size={16} className="mr-3" /> ΚΛΗΣΗ ΤΩΡΑ
                </a>
              </div>
            </div>

            <div className="h-[500px] bg-paper border border-charcoal/5 grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
              {/* Placeholder for Map */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3084.767448332152!2d21.9213!3d39.3642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDIxJzUxLjEiTiAyMcKwNTUnMTYuNyJF!5e0!3m2!1sel!2sgr!4v1620000000000!5m2!1sel!2sgr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="font-serif text-2xl font-bold tracking-tight text-white mb-1">
                ΑΛΕΞΑΝΔΡΟΣ ΜΗΤΣΙΟΣ
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-bronze font-semibold">
                Δικηγόρος παρ' Αρείω Πάγω
              </span>
            </div>

            <div className="flex space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-[10px] uppercase tracking-widest font-medium text-white/40 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="text-[10px] uppercase tracking-widest text-white/30">
              © {new Date().getFullYear()} • All Rights Reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

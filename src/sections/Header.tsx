import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Menu, 
  X,
  Search,
  Package,
  Zap,
  User,
  LogIn,
  ShieldCheck,
  Sparkles,
  Users,
  Layers,
  Briefcase,
} from 'lucide-react';
import { toast } from 'sonner';
import { BoostPlugLogo } from '@/components/common/BoostPlugLogo';

interface HeaderProps {
  onCheckout: () => void;
  onTracking: () => void;
  onAccount: () => void;
  onHome: () => void;
  onAbout: () => void;
  onAdmin?: () => void;
  onIntegrations?: () => void;
  onQuantumInitium?: () => void;
  onVVC?: () => void;
  onVacancies?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export function Header({
  onCheckout,
  onTracking,
  onAccount,
  onHome,
  onAbout,
  onAdmin,
  onIntegrations,
  onQuantumInitium,
  onVVC,
  onVacancies,
  onNavigateSection,
}: HeaderProps) {
  const handleGoIntegrations = onIntegrations || onQuantumInitium || onVVC;
  const { cart, currency, setCurrency, locale, setLocale, user, loginAsDemo } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuDialog = useRef<HTMLDialogElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = menuDialog.current;
    const trigger = menuTrigger.current;
    if (!isMobileMenuOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('[data-menu-close]')?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [isMobileMenuOpen]);

  const handleSectionClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const cartItemCount = cart.length;
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const currencySymbol = currency === 'EUR' ? '€' : '£';

  return (
    <motion.header 
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#090B0F]/90 backdrop-blur-2xl border-b border-[#E5C583]/20 shadow-[0_12px_40px_rgba(0,0,0,0.7)]' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }} className="flex items-center group">
            <BoostPlugLogo size="md" />
          </a>
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsMobileMenuOpen(true)}
              ref={menuTrigger}
              aria-expanded={isMobileMenuOpen}
              aria-controls="boostplug-navigation"
              aria-label="Open menu"
              className=" text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
      <dialog ref={menuDialog} id="boostplug-navigation" aria-label="Hoofdnavigatie"
        onCancel={(event) => { event.preventDefault(); setIsMobileMenuOpen(false); }}
        onClick={(event) => { if (event.target === event.currentTarget) setIsMobileMenuOpen(false); }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex justify-end"
      >
        <div className="w-full sm:w-96 bg-[hsl(220,35%,6%)] border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-6">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  onHome();
                }}
              >
                <BoostPlugLogo size="sm" />
              </a>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Sluit menu"
                data-menu-close
                className="text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <nav className="flex flex-col gap-4">
              {/* Categorie: Diensten */}
              <div>
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-2 px-1">Diensten & Catalogus</p>
                <div className="flex flex-col gap-1.5">
                  <button 
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      handleSectionClick(e, 'products');
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left w-full cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[hsl(142,76%,45%)]" />
                    <span className="text-white text-sm font-medium">Producten</span>
                  </button>
                  <button 
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      handleSectionClick(e, 'abonnementen');
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left w-full cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[hsl(199,89%,48%)]" />
                    <span className="text-white text-sm font-medium">Abonnementen</span>
                  </button>
                </div>
              </div>

              {/* Categorie: Ecosysteem & Integraties */}
              <div>
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-2 px-1">Ecosysteem & Integraties</p>
                <div className="flex flex-col gap-1.5">
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (handleGoIntegrations) handleGoIntegrations();
                      else window.location.hash = '#/integraties';
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[hsl(142,76%,45%)]/10 border border-[hsl(142,76%,45%)]/20 hover:bg-[hsl(142,76%,45%)]/20 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Layers className="w-4 h-4 text-[hsl(142,76%,45%)]" />
                      <span className="text-white text-sm font-medium">Integraties</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[hsl(142,76%,45%)]/20 text-[hsl(142,76%,45%)] font-mono">
                      10 modules
                    </span>
                  </button>
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (handleGoIntegrations) handleGoIntegrations();
                      else window.location.hash = '#/integraties#vvc';
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 hover:bg-sky-500/20 transition-colors text-left cursor-pointer"
                  >
                    <Users className="w-4 h-4 text-sky-400" />
                    <span className="text-sky-300 text-sm font-medium">Verdienende Vrienden Club (VVC)</span>
                  </button>
                  <a 
                    href="#/leden" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <User className="w-4 h-4 text-white/60" />
                    <span className="text-white text-sm font-medium">Voor leden</span>
                  </a>
                </div>
              </div>

              {/* Categorie: Informatie & Tracking */}
              <div>
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-2 px-1">Informatie & Tracking</p>
                <div className="flex flex-col gap-1.5">
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onTracking();
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left cursor-pointer"
                  >
                    <Search className="w-4 h-4 text-[hsl(199,89%,48%)]" />
                    <span className="text-white text-sm">Track bestelling</span>
                  </button>
                  <button 
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      handleSectionClick(e, 'how-it-works');
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left w-full cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span className="text-white text-sm">Hoe het werkt</span>
                  </button>
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onAbout();
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span className="text-white text-sm">Over ons</span>
                  </button>
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (onVacancies) onVacancies();
                      else window.location.hash = '#/vacatures';
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#E5C583]/10 border border-[#E5C583]/20 hover:bg-[#E5C583]/20 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-4 h-4 text-[#E5C583]" />
                      <span className="text-white text-sm font-medium">Carrières & Vacatures</span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#E5C583]/20 text-[#E5C583] font-mono">
                      Djobba
                    </span>
                  </button>
                </div>
              </div>

              {/* Categorie: Account & Beheer */}
              <div>
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-2 px-1">Account & Beheer</p>
                <div className="flex flex-col gap-1.5">
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (user) {
                        onAccount();
                      } else {
                        window.location.hash = '#/login';
                      }
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[hsl(142,76%,45%)]/15 border border-[hsl(142,76%,45%)]/30 text-white hover:bg-[hsl(142,76%,45%)]/25 transition-colors text-left cursor-pointer"
                  >
                    {user ? (
                      <User className="w-4 h-4 text-[hsl(142,76%,45%)]" />
                    ) : (
                      <LogIn className="w-4 h-4 text-[hsl(142,76%,45%)]" />
                    )}
                    <span className="text-white text-sm font-medium">{user ? `Mijn account (${user.name.split(' ')[0]})` : 'Inloggen / Registreren'}</span>
                  </button>

                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onCheckout();
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left cursor-pointer"
                  >
                    <Package className="w-4 h-4 text-[hsl(142,76%,45%)]" />
                    <span className="text-white text-sm">Winkelwagen ({cartItemCount}){cartItemCount > 0 && ` · ${currencySymbol}${cartTotal.toFixed(2)}`}</span>
                  </button>

                  {(user?.accountType === 'admin' || (user?.email && ['info@boostplug.one', 'info@jamaldrenthe.com'].includes(user.email.toLowerCase()))) && (
                    <button 
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if (onAdmin) onAdmin();
                        else window.location.hash = '#/admin';
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition-colors text-left cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-purple-400" />
                      <span className="text-white text-sm font-medium">Controlecentrum (Admin)</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile Demo Accounts Switcher */}
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 space-y-2 mt-2">
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Demo Accounts
                  </span>
                  <span className="text-[10px] text-white/50 font-normal">1-klik wissel</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={async () => {
                      setIsMobileMenuOpen(false);
                      await loginAsDemo('customer');
                      toast.success('Ingelogd als Klant Demo');
                      window.location.hash = '#/account';
                    }}
                    className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-medium text-center cursor-pointer"
                  >
                    🟢 Klant
                  </button>
                  <button
                    onClick={async () => {
                      setIsMobileMenuOpen(false);
                      await loginAsDemo('member');
                      toast.success('Ingelogd als Lid Demo');
                      window.location.hash = '#/account';
                    }}
                    className="p-2 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 text-[11px] font-medium text-center cursor-pointer"
                  >
                    🔵 Lid
                  </button>
                  <button
                    onClick={async () => {
                      setIsMobileMenuOpen(false);
                      await loginAsDemo('admin');
                      toast.success('Ingelogd als Admin Demo');
                      window.location.hash = '#/admin';
                    }}
                    className="p-2 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 text-[11px] font-medium text-center cursor-pointer"
                  >
                    🟣 Admin
                  </button>
                </div>
              </div>
            </nav>
          </div>

          <div className="space-y-4 pt-6 mt-6 border-t border-white/10">
            <div>
              <p className="text-xs text-white/50 mb-2 font-mono uppercase">Valuta</p>
              <div className="flex gap-2">
                <Button
                  variant={currency === 'EUR' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrency('EUR')}
                  className={`flex-1 ${currency === 'EUR' ? 'bg-[hsl(142,76%,45%)] text-[hsl(220,35%,6%)]' : 'border-white/20 text-white'}`}
                >
                  € EUR
                </Button>
                <Button
                  variant={currency === 'GBP' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrency('GBP')}
                  className={`flex-1 ${currency === 'GBP' ? 'bg-[hsl(142,76%,45%)] text-[hsl(220,35%,6%)]' : 'border-white/20 text-white'}`}
                >
                  £ GBP
                </Button>
              </div>
            </div>

            <div>
              <p className="text-xs text-white/50 mb-2 font-mono uppercase">Taal</p>
              <div className="flex gap-2">
                <Button
                  variant={locale === 'nl' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLocale('nl')}
                  className={`flex-1 ${locale === 'nl' ? 'bg-[hsl(142,76%,45%)] text-[hsl(220,35%,6%)]' : 'border-white/20 text-white'}`}
                >
                  🇳🇱 NL
                </Button>
                <Button
                  variant={locale === 'en' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLocale('en')}
                  className={`flex-1 ${locale === 'en' ? 'bg-[hsl(142,76%,45%)] text-[hsl(220,35%,6%)]' : 'border-white/20 text-white'}`}
                >
                  🇬🇧 EN
                </Button>
              </div>
            </div>
          </div>
        </div>
      </dialog>
      )}
    </motion.header>
  );
}

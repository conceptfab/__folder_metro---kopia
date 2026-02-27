import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SectionConfig } from '@/types/catalog';

const DEFAULT_SECTIONS: SectionConfig[] = [
  { id: 'cover', label: 'Cover' },
  { id: 'overview', label: 'Overview' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'variants', label: 'Variants' },
  { id: 'dimensions', label: 'Dimensions' },
  { id: 'materials', label: 'Materials' },
  { id: 'features', label: 'Features' },
  { id: 'assembly', label: 'Assembly' },
];

interface CatalogNavProps {
  sections?: SectionConfig[];
  brandLabel?: string;
  backToCatalogListHref?: string;
}

const CatalogNav = ({
  sections = DEFAULT_SECTIONS,
  brandLabel = 'METRO',
  backToCatalogListHref,
}: CatalogNavProps) => {
  const [activeSection, setActiveSection] = useState('cover');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const visibleSections = sections.filter((s) => s.enabled !== false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sectionElements = visibleSections.map((s) => ({
        id: s.id,
        el: document.getElementById(s.id),
      }));

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i].el;
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sectionElements[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleSections]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav
      role="navigation"
      aria-label="Catalog sections"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-card/95 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {backToCatalogListHref ? (
            <a
              href={backToCatalogListHref}
              className="font-display font-bold text-xl tracking-tight min-h-[44px] min-w-[44px] flex items-center"
              aria-label="Back to catalog list"
            >
              <span
                className={
                  scrolled ? 'text-foreground' : 'text-primary-foreground'
                }
              >
                {brandLabel}
              </span>
            </a>
          ) : (
            <button
              onClick={() => scrollTo('cover')}
              className="font-display font-bold text-xl tracking-tight"
              aria-label={`${brandLabel} - back to top`}
            >
              <span
                className={
                  scrolled ? 'text-foreground' : 'text-primary-foreground'
                }
              >
                {brandLabel}
              </span>
            </button>
          )}

          <ul className="hidden md:flex items-center gap-1" role="list">
            {visibleSections.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => scrollTo(section.id)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors min-h-[44px] min-w-[44px] ${
                    activeSection === section.id
                      ? scrolled
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-accent text-accent-foreground'
                      : scrolled
                        ? 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        : 'text-on-dark-muted hover:text-on-dark hover:bg-primary-foreground/10'
                  }`}
                  aria-current={
                    activeSection === section.id ? 'true' : undefined
                  }
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-md min-h-[44px] min-w-[44px] flex items-center justify-center ${
              scrolled ? 'text-foreground' : 'text-primary-foreground'
            }`}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <ul className="px-4 py-3 space-y-1" role="list">
              {visibleSections.map((section) => (
                <li key={section.id}>
                  <button
                    onClick={() => scrollTo(section.id)}
                    className={`w-full text-left px-4 py-3 text-sm font-medium rounded-md min-h-[44px] transition-colors ${
                      activeSection === section.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default CatalogNav;

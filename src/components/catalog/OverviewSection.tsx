import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import type { OverviewData } from '@/types/catalog';
import { getIcon } from '@/lib/icon-map';

interface OverviewSectionProps {
  data: OverviewData;
}

const OverviewSection = ({ data }: OverviewSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="overview"
      className="section-padding bg-background"
      aria-labelledby="overview-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-display font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              {data.sectionLabel}
            </p>
            <h2
              id="overview-title"
              className="font-display font-bold text-foreground leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}
            >
              {data.title}
              {data.titleLine2 && (
                <>
                  <br />
                  {data.titleLine2}
                </>
              )}
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground font-body text-base leading-relaxed max-w-lg">
              {data.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {data.quickLinkLabels.map((label) => (
                <button
                  key={label}
                  onClick={() =>
                    document
                      .getElementById(label.toLowerCase())
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="px-4 py-2 border border-border rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors min-h-[44px]"
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <figure className="bg-surface rounded-lg p-8 lg:p-12">
              <img
                src={data.packshotImage}
                alt={data.packshotImageAlt}
                className="w-full h-auto"
                loading="lazy"
              />
              <figcaption className="mt-4 text-center text-sm text-muted-foreground">
                {data.packshotCaption}
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.features.map((f, i) => {
            const Icon = getIcon(f.icon);
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-surface-elevated border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-md bg-warm-light flex items-center justify-center mb-4">
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-base mb-1">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;

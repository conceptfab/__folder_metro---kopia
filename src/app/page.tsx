'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCatalogList, getGlobalConfig } from '@/lib/catalog-loader';
import type { GlobalConfig } from '@/lib/catalog-loader';
import { LayoutGrid } from 'lucide-react';

export default function IndexPage() {
  const [catalogs, setCatalogs] = useState<
    Array<{
      id: string;
      meta: {
        title: string;
        description: string;
        brandName: string;
        collectionName: string;
      };
    }>
  >([]);
  const [globalConfig, setGlobalConfig] = useState<GlobalConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCatalogList(), getGlobalConfig()]).then(
      ([list, config]) => {
        setCatalogs(list);
        setGlobalConfig(config);
        setLoading(false);
      },
    );
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="font-display font-bold text-2xl text-foreground">
            {globalConfig?.siteTitle ?? 'Metro Office Furniture'}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {globalConfig?.siteSubtitle ??
              'Product catalogues — browse by collection'}
          </p>
        </div>
      </header>

      <main
        id="main-content"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        lang="en"
      >
        <section aria-labelledby="catalog-list-title">
          <h2
            id="catalog-list-title"
            className="font-display font-semibold text-lg text-foreground mb-6 flex items-center gap-2"
          >
            <LayoutGrid size={22} className="text-accent" aria-hidden />
            {globalConfig?.catalogListTitle ?? 'Available catalogues'}
          </h2>

          {loading ? (
            <p className="text-muted-foreground">Loading catalogues…</p>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {catalogs.map(({ id, meta }) => (
                  <Link
                    key={id}
                    href={`/catalog/${id}`}
                    className="group block p-6 rounded-lg border border-border bg-surface-elevated hover:border-accent hover:shadow-md transition-all min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <h3 className="font-display font-semibold text-foreground group-hover:text-accent transition-colors">
                      {meta.collectionName}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {meta.description}
                    </p>
                    <span className="inline-block mt-3 text-sm font-medium text-accent group-hover:underline">
                      View catalogue →
                    </span>
                  </Link>
                ))}
              </div>

              {catalogs.length === 0 && (
                <p className="text-muted-foreground">
                  No catalogues available.
                </p>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="mt-16 py-8 border-t border-border text-center">
        <p className="text-muted-foreground text-sm">
          {globalConfig?.footerText ??
            '© 2025 Metro Office Furniture. Co-financed by European Funds (PARP).'}
        </p>
      </footer>
    </div>
  );
}

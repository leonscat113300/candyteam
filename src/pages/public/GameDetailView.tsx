import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Smartphone,
  Store,
  X,
} from 'lucide-react';
import { GameIcon } from '../../components/shared/GameIcon';
import { GooglePlayIcon } from '../../components/shared/GooglePlayIcon';
import { SEOHead } from '../../components/shared/SEOHead';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useContent } from '../../hooks/useContent';
import { PageSlug } from '../../types/content';

export interface GameDetailViewProps {
  slug: string;
}

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderRichCopy(content: string): React.ReactNode {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed === '---') {
      return <hr key={idx} className="border-white/10 my-2" />;
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3
          key={idx}
          className="font-display text-lg font-semibold text-[#cebdff] pt-2"
        >
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
      const text = trimmed.replace(/^#{1,2}\s+/, '');
      return (
        <h3 key={idx} className="font-display text-xl font-bold text-white">
          {text}
        </h3>
      );
    }

    const lines = trimmed.split('\n');
    const isList = lines.every((line) => line.trim().startsWith('- '));
    if (isList) {
      return (
        <ul key={idx} className="space-y-2 pl-1">
          {lines.map((line, liIdx) => (
            <li
              key={liIdx}
              className="flex items-start gap-2.5 text-sm sm:text-base text-[#cbc3d6]"
            >
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BDA7FF] shrink-0" />
              <span>{renderInlineBold(line.trim().slice(2))}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed"
      >
        {renderInlineBold(trimmed)}
      </p>
    );
  });
}

export const GameDetailView: React.FC<GameDetailViewProps> = ({ slug }) => {
  const { store } = useContent();
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(
    null
  );
  if (!store) return null;

  const game = store.games.find(
    (g) =>
      g.slug === slug ||
      (slug === 'brain-hero' && g.slug === 'brain-challenge') ||
      (slug === 'brain-challenge' && g.slug === 'brain-hero') ||
      (slug === 'stickman-painter' && g.slug === 'color-world') ||
      (slug === 'color-world' && g.slug === 'stickman-painter')
  );

  if (!game) {
    return (
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">
          Game Not Found
        </h1>
        <p className="text-sm text-[#cbc3d6]">
          The requested game could not be found in the CandyGame catalog.
        </p>
        <Link to="/games" className="inline-block">
          <Button variant="primary" leftIcon={<ArrowLeft size={16} />}>
            Back to Games
          </Button>
        </Link>
      </section>
    );
  }

  const category = game.categoryId
    ? store.categories.find((c) => c.id === game.categoryId)
    : undefined;
  const pageSlug: PageSlug | undefined =
    game.slug === 'brain-hero' || game.slug === 'brain-challenge'
      ? 'brain-hero'
      : game.slug === 'stickman-painter' || game.slug === 'color-world'
        ? 'stickman-painter'
        : undefined;
  const pageContent = pageSlug ? store.pages[pageSlug] : undefined;

  const overviewHeading =
    pageContent?.sections.overview?.heading || 'About the Game';
  const highlightsHeading =
    pageContent?.sections.highlights?.heading || 'Key Features';
  const galleryHeading =
    pageContent?.sections.gallery?.heading || 'Media & Screenshots';

  const plainShortDescription = game.shortDescription
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*/g, '')
    .replace(/\n+/g, ' ')
    .trim();

  const gameJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MobileApplication', 'VideoGame'],
        name: game.name,
        applicationCategory: 'GameApplication',
        operatingSystem: game.platform.join(', ') || 'Android',
        description: game.seo?.description || plainShortDescription,
        url: `https://candygame.bond/${game.slug}.html`,
        author: {
          '@type': 'Organization',
          name: store.studio.studioName || 'CandyGame',
          url: 'https://candygame.bond/',
        },
        publisher: {
          '@type': 'Organization',
          name: store.studio.studioName || 'CandyGame',
          url: 'https://candygame.bond/',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://candygame.bond/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Games',
            item: 'https://candygame.bond/games.html',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: game.name,
            item: `https://candygame.bond/${game.slug}.html`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead
        seo={game.seo}
        fallbackTitle={`${game.name} — ${store.studio.studioName}`}
        fallbackDescription={plainShortDescription}
        jsonLd={gameJsonLd}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-10 pb-20 space-y-12">
        <div>
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-sm text-[#cbc3d6] hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Games</span>
          </Link>
        </div>

        {/* Game Hero */}
        <div className="candy-glass-card rounded-[2.5rem] p-7 sm:p-10 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <GameIcon game={game} size="xl" />
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {category ? (
                    <StatusBadge status="tag" label={category.name} />
                  ) : null}
                  {game.featured ? (
                    <StatusBadge status="featured" label="Featured Title" />
                  ) : null}
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                  {pageContent?.hero.heading || game.name}
                </h1>

                <div className="max-w-2xl space-y-2.5">
                  {renderRichCopy(game.shortDescription)}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#cbc3d6] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Smartphone size={14} className="text-[#BDA7FF]" />
                    Platform: {game.platform.join(', ')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    {game.googlePlayUrl ? (
                      <GooglePlayIcon size={14} />
                    ) : (
                      <Store size={14} className="text-[#BDA7FF]" />
                    )}
                    Store: {game.storeName}
                  </span>
                  {game.version ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Version {game.version}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {game.googlePlayUrl ? (
                <a
                  href={game.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    leftIcon={<GooglePlayIcon size={19} />}
                    rightIcon={<ExternalLink size={16} />}
                  >
                    {pageContent?.hero.primaryCtaLabel || 'Get on Google Play'}
                  </Button>
                </a>
              ) : (
                <div className="px-5 py-3 rounded-full bg-[#151123] border border-[#BDA7FF]/20 text-xs sm:text-sm text-[#cbc3d6]">
                  Google Play URL not configured yet
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Overview & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              {overviewHeading}
            </h2>
            <div className="space-y-4">{renderRichCopy(game.fullDescription)}</div>
          </div>

          <div className="lg:col-span-5 candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-white">
                {highlightsHeading}
              </h2>
              {game.featuresIntro ? (
                <p className="text-sm text-[#cbc3d6]">{game.featuresIntro}</p>
              ) : null}
            </div>

            <ul className="space-y-4">
              {game.features.map((feat, idx) => {
                const splitIdx = feat.indexOf(' — ');
                const title = splitIdx !== -1 ? feat.slice(0, splitIdx) : '';
                const desc = splitIdx !== -1 ? feat.slice(splitIdx + 3) : feat;
                return (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#e7defa]"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[#BDA7FF] shrink-0 mt-0.5"
                    />
                    <div className="space-y-0.5">
                      {title ? (
                        <p className="font-semibold text-white">{title}</p>
                      ) : null}
                      <p className="text-[#cbc3d6] leading-relaxed">{desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {game.featuresOutro ? (
              <p className="pt-4 border-t border-white/10 text-sm font-medium text-[#cebdff] leading-relaxed">
                {game.featuresOutro}
              </p>
            ) : null}
          </div>
        </div>

        {/* Screenshots Gallery */}
        <div className="candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-white">
              {galleryHeading}
            </h2>
            {game.packageId ? (
              <span className="text-xs text-[#948e9f] font-mono">
                {game.packageId}
              </span>
            ) : null}
          </div>

          {game.screenshots.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {game.screenshots.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedScreenshot(src)}
                  aria-label={`View ${game.name} screenshot ${idx + 1}`}
                  className="group rounded-2xl overflow-hidden bg-[#151123] border border-[#BDA7FF]/20 hover:border-[#BDA7FF]/60 aspect-[9/16] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDA7FF]"
                >
                  <img
                    src={src}
                    alt={`${game.name} screenshot ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#151123] border border-dashed border-[#BDA7FF]/20 p-10 text-center space-y-2">
              <ImageIcon size={28} className="mx-auto text-[#77718B]" />
              <p className="text-sm font-medium text-[#e7defa]">
                No gameplay screenshots attached yet
              </p>
              <p className="text-xs text-[#948e9f]">
                Add verified screenshots for {game.name} in the Admin Panel under
                Games Management.
              </p>
            </div>
          )}
        </div>
      </section>

      {selectedScreenshot ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${game.name} screenshot preview`}
          onClick={() => setSelectedScreenshot(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm w-full max-h-[90vh] flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setSelectedScreenshot(null)}
              aria-label="Close preview"
              className="absolute -top-3 -right-3 z-10 w-10 h-10 rounded-full bg-[#272143] border border-[#BDA7FF]/40 text-white hover:bg-[#7652d6] flex items-center justify-center shadow-lg cursor-pointer"
            >
              <X size={18} />
            </button>
            <img
              src={selectedScreenshot}
              alt={`${game.name} full screenshot`}
              referrerPolicy="no-referrer"
              className="max-h-[85vh] w-auto rounded-2xl border border-[#BDA7FF]/30 shadow-2xl object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
};

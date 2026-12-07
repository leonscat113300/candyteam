import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../../components/shared/SEOHead';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { useContent } from '../../hooks/useContent';

type AboutTab = 'overview' | 'team';

export const AboutUs: React.FC = () => {
  const { store } = useContent();
  const [activeTab, setActiveTab] = useState<AboutTab>('overview');

  if (!store) return null;

  const page = store.pages.about;
  const { studio } = store;
  const storySection = page.sections.story;
  const missionSection = page.sections.missionVision;
  const visionSection = page.sections.vision;
  const valuesSection = page.sections.values;
  const teamSection = page.sections.team;
  const teamMembers = teamSection?.items || [];

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'About CandyGame',
        url: 'https://candygame.bond/about.html',
        description: store.seo.pages.about?.description || studio.shortBio,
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
            name: 'About Us',
            item: 'https://candygame.bond/about.html',
          },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead seo={store.seo.pages.about || page.seo} jsonLd={aboutJsonLd} />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 pb-20 space-y-12">
        <div className="max-w-3xl space-y-5">
          {page.hero.subheading ? (
            <p className="text-xs font-semibold text-[#BDA7FF]">
              {page.hero.subheading}
            </p>
          ) : null}
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            {page.hero.heading}
          </h1>
          <p className="text-base sm:text-lg text-[#cbc3d6] leading-relaxed">
            {page.hero.body}
          </p>
          {page.hero.primaryCtaLabel ? (
            <div className="pt-2">
              <Link to={page.hero.primaryCtaPath || '/games'}>
                <Button variant="primary" size="lg" rightIcon={<ArrowRight size={17} />}>
                  {page.hero.primaryCtaLabel}
                </Button>
              </Link>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Tabs
            tabs={[
              { id: 'overview', label: 'Studio Overview' },
              { id: 'team', label: 'Our Team' },
            ]}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as AboutTab)}
          />
        </div>

        {activeTab === 'team' ? (
          <div className="space-y-8">
            <div className="space-y-2 max-w-2xl">
              {teamSection?.subheading ? (
                <p className="text-xs font-semibold text-[#BDA7FF]">
                  {teamSection.subheading}
                </p>
              ) : null}
              <h2 className="font-display text-3xl font-bold text-white">
                {teamSection?.heading || 'Meet the CandyGame Team'}
              </h2>
              <p className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed">
                {teamSection?.body ||
                  'The creators behind Brain Challenge and Color World—combining game design direction, Android engineering, and expressive visual craft.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teamMembers.map((member) => (
                <article
                  key={member.id}
                  className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#2b2347] via-[#1f1a35] to-[#151123] border-b border-[#BDA7FF]/10">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={`${member.title}${member.label ? ` — ${member.label}` : ''}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : null}
                  </div>
                  <div className="p-7 space-y-2.5 flex-1">
                    {member.label ? (
                      <p className="text-xs font-semibold text-[#BDA7FF]">
                        {member.label}
                      </p>
                    ) : null}
                    <h3 className="font-display text-2xl font-bold text-white">
                      {member.title}
                    </h3>
                    <p className="text-sm text-[#cbc3d6] leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col">
                {storySection?.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={storySection.image}
                      alt={storySection.heading || 'Our Studio Story'}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="p-7 space-y-3 flex-1">
                  <h2 className="font-display text-2xl font-bold text-white">
                    {storySection?.heading || 'Our Studio Story'}
                  </h2>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {studio.fullStory || storySection?.body}
                  </p>
                </div>
              </div>

              <div className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col">
                {missionSection?.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={missionSection.image}
                      alt="Mission"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="p-7 space-y-3 flex-1">
                  <h2 className="font-display text-2xl font-bold text-[#cebdff]">
                    Mission
                  </h2>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {studio.mission}
                  </p>
                </div>
              </div>

              <div className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col">
                {visionSection?.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={visionSection.image}
                      alt="Vision"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="p-7 space-y-3 flex-1">
                  <h2 className="font-display text-2xl font-bold text-[#cebdff]">
                    Vision
                  </h2>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {studio.vision || visionSection?.body}
                  </p>
                </div>
              </div>
            </div>

            {valuesSection ? (
              <div className="space-y-8">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="font-display text-3xl font-bold text-white">
                    {valuesSection.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#cbc3d6]">
                    {valuesSection.body}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(valuesSection.items || []).map((val) => (
                    <div
                      key={val.id}
                      className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col"
                    >
                      {val.image ? (
                        <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                          <img
                            src={val.image}
                            alt={val.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                          />
                        </div>
                      ) : null}
                      <div className="p-7 space-y-3 flex-1">
                        <h3 className="font-display text-xl font-semibold text-white">
                          {val.title}
                        </h3>
                        <p className="text-sm text-[#cbc3d6] leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </section>
    </>
  );
};

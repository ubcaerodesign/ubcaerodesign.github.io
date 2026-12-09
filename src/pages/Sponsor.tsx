import { useEffect } from 'react';
import clsx from 'clsx';
import { Button } from './../components/Buttons';
import { MarginWrapper, Section, Reveal, SectionDivider } from './../components/Sections';
import { SPONSOR_LOGOS, type SponsorTierKey } from './../data/sponsors';
import HeroSponsorBg from './../assets/images/projects/25 Adv Plane in Flight.jpg';
import SponsorPhoto1 from './../assets/images/sponsors/sponsorphoto1.JPG';
import SponsorPhoto2 from './../assets/images/sponsors/sponsorphoto2.jpg';

const HERO_HIGHLIGHTS = [
  { value: '30+', label: 'Years Active' },
  { value: '23', label: 'Top-5 Finishes' },
  { value: '75+', label: 'Team Members' },
  { value: '14', label: 'Disciplines' },
];

type TierKey = 'bronze' | 'silver' | 'gold' | 'platinum' | 'title';

interface SponsorTier {
  key: TierKey;
  name: string;
  amount: string;
  badgeClass: string;
  borderClass: string;
  featured?: boolean;
}

const SPONSOR_TIERS: SponsorTier[] = [
  {
    key: 'bronze',
    name: 'Bronze',
    amount: '$250',
    badgeClass: 'text-amber-200 bg-amber-800/35 border-amber-600/40',
    borderClass: 'border-white/10',
  },
  {
    key: 'silver',
    name: 'Silver',
    amount: '$1,000',
    badgeClass: 'text-slate-100 bg-slate-400/20 border-slate-300/40',
    borderClass: 'border-white/10',
  },
  {
    key: 'gold',
    name: 'Gold',
    amount: '$2,000',
    badgeClass: 'text-amber-200 bg-amber-400/20 border-amber-400/45',
    borderClass: 'border-amber-400/25',
  },
  {
    key: 'platinum',
    name: 'Platinum',
    amount: '$5,000',
    badgeClass: 'text-sky-100 bg-sky-300/20 border-sky-200/40',
    borderClass: 'border-sky-200/25',
  },
  {
    key: 'title',
    name: 'Title',
    amount: '$10,000+',
    badgeClass: 'text-aero-navy bg-aero-yellow border-aero-yellow',
    borderClass: 'border-white/35 shadow-[0_0_35px_rgba(0,53,101,0.45)]',
    featured: true,
  },
];

const TIER_CARD_STYLES: Record<SponsorTierKey, { label: string; border: string; badge: string }> = {
  title: {
    label: 'Title',
    border:
      'border-white/50 hover:border-white shadow-[0_0_24px_rgba(255,255,255,0.12)] hover:shadow-[0_14px_34px_rgba(255,255,255,0.22)]',
    badge:
      'text-aero-navy bg-aero-yellow border-aero-yellow shadow-[0_0_14px_rgba(255,255,255,0.45)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.75)]',
  },
  platinum: {
    label: 'Platinum',
    border:
      'border-sky-300/45 hover:border-sky-200/80 shadow-[0_0_20px_rgba(125,211,252,0.1)] hover:shadow-[0_14px_32px_rgba(125,211,252,0.22)]',
    badge:
      'text-sky-100 bg-sky-300/20 border-sky-200/50 shadow-[0_0_14px_rgba(125,211,252,0.3)] group-hover:shadow-[0_0_20px_rgba(125,211,252,0.55)] [text-shadow:0_0_8px_rgba(125,211,252,0.55)]',
  },
  gold: {
    label: 'Gold',
    border:
      'border-amber-400/45 hover:border-amber-300/80 shadow-[0_0_20px_rgba(251,191,36,0.1)] hover:shadow-[0_14px_32px_rgba(251,191,36,0.22)]',
    badge:
      'text-amber-200 bg-amber-400/20 border-amber-400/50 shadow-[0_0_14px_rgba(251,191,36,0.3)] group-hover:shadow-[0_0_20px_rgba(251,191,36,0.55)] [text-shadow:0_0_8px_rgba(251,191,36,0.55)]',
  },
  silver: {
    label: 'Silver',
    border:
      'border-slate-300/40 hover:border-slate-200/75 shadow-[0_0_18px_rgba(203,213,225,0.08)] hover:shadow-[0_14px_32px_rgba(203,213,225,0.2)]',
    badge:
      'text-slate-100 bg-slate-400/20 border-slate-300/50 shadow-[0_0_14px_rgba(226,232,240,0.25)] group-hover:shadow-[0_0_20px_rgba(226,232,240,0.45)] [text-shadow:0_0_8px_rgba(226,232,240,0.5)]',
  },
  bronze: {
    label: 'Bronze',
    border:
      'border-amber-600/45 hover:border-amber-500/80 shadow-[0_0_18px_rgba(217,119,6,0.1)] hover:shadow-[0_14px_32px_rgba(217,119,6,0.22)]',
    badge:
      'text-amber-200 bg-amber-800/35 border-amber-600/55 shadow-[0_0_14px_rgba(217,119,6,0.3)] group-hover:shadow-[0_0_20px_rgba(217,119,6,0.55)] [text-shadow:0_0_8px_rgba(217,119,6,0.5)]',
  },
  contributor: {
    label: 'Contributor',
    border:
      'border-aero-light-blue/25 hover:border-aero-light-blue/55 hover:shadow-[0_14px_32px_rgba(0,53,101,0.45)]',
    badge:
      'text-aero-light-blue bg-aero-mid-blue/40 border-aero-light-blue/35 shadow-[0_0_12px_rgba(201,214,234,0.2)] group-hover:shadow-[0_0_18px_rgba(201,214,234,0.4)] [text-shadow:0_0_8px_rgba(201,214,234,0.35)]',
  },
};

const TIER_BENEFITS: { label: string; tiers: Record<TierKey, boolean> }[] = [
  {
    label: 'Logo on Team Apparel & Website',
    tiers: { bronze: true, silver: true, gold: true, platinum: true, title: true },
  },
  {
    label: 'Social Media Recognition (Instagram, LinkedIn, Facebook)',
    tiers: { bronze: false, silver: true, gold: true, platinum: true, title: true },
  },
  {
    label: 'Corporate Banner Display',
    tiers: { bronze: false, silver: false, gold: true, platinum: true, title: true },
  },
  {
    label: 'Plane Wing Decals (Standard Size)',
    tiers: { bronze: false, silver: false, gold: true, platinum: true, title: true },
  },
  {
    label: 'Plane Wing Decals (Custom Size)',
    tiers: { bronze: false, silver: false, gold: false, platinum: true, title: true },
  },
  {
    label: 'Internal Recruitment Access',
    tiers: { bronze: false, silver: false, gold: false, platinum: true, title: true },
  },
  {
    label: 'Aerial Banner Display',
    tiers: { bronze: false, silver: false, gold: false, platinum: true, title: true },
  },
  {
    label: 'Plane Livery Preference',
    tiers: { bronze: false, silver: false, gold: false, platinum: false, title: true },
  },
];

const PACKAGE_URL = `${import.meta.env.BASE_URL}sponsorship-package.pdf`;

export default function Sponsor() {

  useEffect(() => {
    document.title = 'Sponsor – UBC AeroDesign';
  }, []);

  return (
    <div className="min-h-screen bg-[#06121f]">

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-[85vh] flex items-center pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HeroSponsorBg}
            alt=""
            className="w-full h-full object-cover object-center opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06121f]/85 via-[#06121f]/65 to-[#06121f]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06121f]/90 via-[#06121f]/55 to-transparent" />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-aero-mid-blue/15 blur-[150px] rounded-full pointer-events-none" />

        <MarginWrapper className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <Reveal direction="up" delay={0.1}>
                <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-6 flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-aero-yellow" /> Partner With Us
                </p>
              </Reveal>
              <Reveal direction="up" delay={0.2}>
                <h1 className="font-titillium font-semibold text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6 sm:mb-8 text-glow">
                  BECOME A<br />SPONSOR
                </h1>
              </Reveal>
              <Reveal direction="up" delay={0.3}>
                <p className="font-lato text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-aero-yellow pl-5 sm:pl-6 mb-8 sm:mb-10">
                  Help us push the boundaries of student-led aerospace engineering. Your support fuels hands-on aircraft manufacturing, autonomous avionics, and international competition excellence.
                </p>
              </Reveal>
              <Reveal direction="up" delay={0.4}>
                <div className="flex flex-wrap gap-4 sm:gap-5">
                  <a
                    href={PACKAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center font-titillium font-semibold tracking-widest text-sm px-7 sm:px-8 py-3.5 uppercase transition-all duration-300 backdrop-blur-sm whitespace-nowrap bg-aero-yellow text-aero-navy border border-aero-yellow hover:bg-white/80 hover:border-white/80 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  >
                    View Sponsorship Package
                  </a>
                  <Button
                    destination="#tiers"
                    value="Explore Tiers"
                    variant="outline"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="right" delay={0.25}>
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-br from-aero-mid-blue/35 to-white/10 rounded-2xl blur-xl pointer-events-none" />
                  <div className="relative glass-panel rounded-2xl border border-white/15 p-6 sm:p-7 md:p-9 shadow-2xl">
                    <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-xs mb-5 flex items-center gap-3">
                      <span className="w-6 h-[1px] bg-aero-yellow" /> Sponsorship Impact
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-white/10">
                      {HERO_HIGHLIGHTS.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 sm:px-4 py-3.5"
                        >
                          <div className="font-titillium font-semibold text-2xl md:text-3xl text-white leading-none">
                            {item.value}
                          </div>
                          <div className="font-lato text-[11px] tracking-[0.15em] uppercase text-white/50 mt-1.5">
                            {item.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-3 font-lato text-sm text-white/70 mb-6">
                      <li className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-aero-yellow mt-2 shrink-0" />
                        <span>Brand visibility on competition aircraft, team apparel, and digital channels</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-aero-light-blue mt-2 shrink-0" />
                        <span>Direct recruitment access to UBC students from a wide range of disciplines</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-aero-yellow mt-2 shrink-0" />
                        <span>Empowering hands-on STEM workshops, flight testing, and community outreach</span>
                      </li>
                    </ul>

                    <a
                      href="mailto:sponsor@ubcaerodesign.com"
                      className="group flex items-center justify-between gap-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 px-4 py-3 transition-all duration-300"
                    >
                      <div className="min-w-0">
                        <p className="font-lato text-[10px] tracking-[0.18em] uppercase text-white/45">
                          Sponsorship Inquiries
                        </p>
                        <p className="font-titillium font-semibold text-sm text-white truncate">
                          sponsor@ubcaerodesign.com
                        </p>
                      </div>
                      <span className="font-titillium text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </MarginWrapper>
      </section>

      {/* ═══════════════ HOW SPONSORS HELP US ═══════════════ */}
      <Section>
        <MarginWrapper>
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">

            {/* Left — Image */}
            <Reveal direction="left" className="lg:w-1/2 w-full">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-aero-mid-blue/40 to-aero-light-blue/10 rounded-2xl blur-xl group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/30 transition-all duration-500">
                  <img
                    src={SponsorPhoto1}
                    alt="UBC AeroDesign plane in flight"
                    className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06121f]/50 to-transparent" />
                </div>
              </div>
            </Reveal>

            {/* Right — Text */}
            <Reveal direction="right" className="lg:w-1/2 w-full">
              <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-5 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-aero-yellow" /> Why Sponsor
              </p>
              <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight mb-8">
                HOW SPONSORS<br />HELP US
              </h2>
              <div className="space-y-5">
                <p className="font-lato text-lg text-white/65 leading-relaxed">
                  The SAE AeroDesign Competition is our annual challenge. It shifts in missions and classes (Micro & Advanced), requiring crafting efficient, lightweight aircraft. Amidst diverse global teams, we prove our mettle.
                </p>
                <p className="font-lato text-lg text-white/65 leading-relaxed">
                  Our 20+ top placements among 40+ teams highlight our prowess. It's about facing challenges, real competition, and growth. Join us as we pursue higher heights and harness the competitive spirit that propels our journey.
                </p>
              </div>
            </Reveal>

          </div>
        </MarginWrapper>
      </Section>

      <SectionDivider />

      {/* ═══════════════ HOW WE GIVE BACK ═══════════════ */}
      <Section>
        <MarginWrapper>
          <div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-24 items-center">

            {/* Right — Image */}
            <Reveal direction="right" className="lg:w-1/2 w-full">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-bl from-aero-yellow/20 to-aero-mid-blue/10 rounded-2xl blur-xl group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/30 transition-all duration-500">
                  <img
                    src={SponsorPhoto2}
                    alt="UBC AeroDesign workspace"
                    className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06121f]/50 to-transparent" />
                </div>
              </div>
            </Reveal>

            {/* Left — Text */}
            <Reveal direction="left" className="lg:w-1/2 w-full">
              <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-5 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-aero-yellow" /> Giving Back
              </p>
              <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight mb-8">
                HOW WE<br />GIVE BACK
              </h2>
              <div className="space-y-5">
                <p className="font-lato text-lg text-white/65 leading-relaxed">
                  At UBC AeroDesign, we believe in the value of reciprocity. Just as our sponsors enable us to achieve our goals, we're dedicated to giving back. Through knowledge-sharing sessions, workshops, and outreach programs, we actively engage with our local and global communities.
                </p>
                <p className="font-lato text-lg text-white/65 leading-relaxed">
                  By sponsoring us, you're not only investing in our success but also empowering the broader engineering community. Together, we inspire future engineers, promote STEM education, and create a lasting impact on the world of aerospace engineering.
                </p>
              </div>
            </Reveal>

          </div>
        </MarginWrapper>
      </Section>

      <SectionDivider />

      {/* ═══════════════ CURRENT SPONSORS ═══════════════ */}
      <Section>
        <MarginWrapper>
          <Reveal>
            <div className="text-center mb-12 sm:mb-14">
              <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-4">Our Partners</p>
              <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white">
                2026-2027 CURRENT SPONSORS
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {SPONSOR_LOGOS.map((logo) => {
                const tierStyle = logo.tier ? TIER_CARD_STYLES[logo.tier] : undefined;

                const cardClasses = clsx(
                  'relative glass-panel rounded-xl px-3 pt-8 pb-3 md:px-4 md:pt-9 md:pb-4 flex items-center justify-center border hover:bg-aero-dark-blue/80 hover:-translate-y-1 transition-all duration-300 group aspect-[16/10]',
                  tierStyle
                    ? tierStyle.border
                    : 'border-white/10 hover:border-white/35 hover:shadow-[0_14px_32px_rgba(0,53,101,0.45)]'
                );

                const badgeNode = tierStyle && (
                  <span
                    className={clsx(
                      'absolute top-2.5 left-2.5 font-titillium font-semibold text-[9px] md:text-[10px] leading-none tracking-[0.14em] uppercase px-2 py-1 rounded-full border transition-shadow duration-300',
                      tierStyle.badge
                    )}
                  >
                    {tierStyle.label}
                  </span>
                );

                const imgNode = (
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={clsx(
                      'max-h-12 sm:max-h-14 md:max-h-16 max-w-[88%] object-contain opacity-100 transition-transform duration-300 group-hover:scale-110',
                      logo.isJpg ? 'rounded-md' : 'logo-white-outline'
                    )}
                  />
                );

                if (logo.url) {
                  return (
                    <a
                      key={logo.alt}
                      href={logo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${logo.alt} website`}
                      title={logo.alt}
                      className={cardClasses}
                    >
                      {badgeNode}
                      {imgNode}
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-2.5 text-[11px] text-white/0 group-hover:text-white/60 transition-colors"
                      >
                        ↗
                      </span>
                    </a>
                  );
                }

                return (
                  <div key={logo.alt} title={logo.alt} className={cardClasses}>
                    {badgeNode}
                    {imgNode}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </MarginWrapper>
      </Section>

      <SectionDivider />

      {/* ═══════════════ SPONSOR TIERS & BENEFITS ═══════════════ */}
      <Section id="tiers" alt>
        <MarginWrapper>
          <Reveal>
            <div className="max-w-3xl mb-12">
              <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-aero-yellow" /> 2026–2027 Tiers
              </p>
              <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight mb-4">
                SPONSOR TIERS &amp; BENEFITS
              </h2>
              <p className="font-lato text-white/65 text-base sm:text-lg leading-relaxed">
                All contribution values are in CAD. As one of UBC’s longest-running engineering design teams, we ensure every partner receives meaningful recognition across our aircraft, apparel, and campus outreach.
              </p>
            </div>
          </Reveal>

          {/* Desktop Comparison Matrix */}
          <Reveal delay={0.1}>
            <div className="hidden lg:block glass-panel rounded-2xl border border-white/10 overflow-hidden">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="py-6 px-6 font-titillium font-semibold text-sm tracking-[0.15em] uppercase text-white/75 w-[32%]">
                      Benefit
                      <span className="block font-lato font-normal text-xs normal-case tracking-normal text-white/40 mt-1">
                        Values in CAD
                      </span>
                    </th>
                    {SPONSOR_TIERS.map((tier) => (
                      <th
                        key={tier.key}
                        className={clsx(
                          'py-6 px-4 text-center border-l border-white/10',
                          tier.featured && 'bg-aero-mid-blue/35'
                        )}
                      >
                        <span
                          className={clsx(
                            'inline-block font-titillium font-semibold text-xs tracking-[0.16em] uppercase px-3 py-1 rounded-full border mb-2',
                            tier.badgeClass
                          )}
                        >
                          {tier.name}
                        </span>
                        <div className="font-titillium font-semibold text-2xl text-white">
                          {tier.amount}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TIER_BENEFITS.map((benefit, idx) => (
                    <tr
                      key={benefit.label}
                      className={clsx(
                        'border-b border-white/5 last:border-b-0 transition-colors hover:bg-white/[0.03]',
                        idx % 2 === 1 && 'bg-white/[0.015]'
                      )}
                    >
                      <td className="py-4 px-6 font-lato text-sm text-white/80">
                        {benefit.label}
                      </td>
                      {SPONSOR_TIERS.map((tier) => {
                        const included = benefit.tiers[tier.key];
                        return (
                          <td
                            key={tier.key}
                            className={clsx(
                              'py-4 px-4 text-center border-l border-white/10',
                              tier.featured && 'bg-aero-mid-blue/20'
                            )}
                          >
                            {included ? (
                              <span
                                aria-label="Included"
                                className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs font-bold"
                              >
                                ✓
                              </span>
                            ) : (
                              <span aria-label="Not included" className="text-white/20 text-sm">
                                —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Stacked Tier Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
              {SPONSOR_TIERS.map((tier) => {
                const includedBenefits = TIER_BENEFITS.filter((b) => b.tiers[tier.key]);
                return (
                  <div
                    key={tier.key}
                    className={clsx(
                      'glass-panel rounded-2xl p-6 border flex flex-col',
                      tier.borderClass,
                      tier.featured && 'sm:col-span-2 bg-aero-mid-blue/20'
                    )}
                  >
                    <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                      <span
                        className={clsx(
                          'inline-block font-titillium font-semibold text-xs tracking-[0.16em] uppercase px-3 py-1 rounded-full border',
                          tier.badgeClass
                        )}
                      >
                        {tier.name}
                      </span>
                      <span className="font-titillium font-semibold text-2xl text-white">
                        {tier.amount} <span className="text-xs font-lato text-white/45">CAD</span>
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {includedBenefits.map((benefit) => (
                        <li key={benefit.label} className="flex items-start gap-2.5 font-lato text-sm text-white/80">
                          <span className="text-aero-light-blue font-bold shrink-0 mt-0.5">✓</span>
                          <span>{benefit.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel rounded-xl p-5 border border-white/10">
                <p className="font-titillium font-semibold text-xs tracking-[0.18em] uppercase text-aero-light-blue mb-1.5">
                  Contributor Status (&lt; $250 CAD)
                </p>
                <p className="font-lato text-sm text-white/60 leading-relaxed">
                  Contributions under $250 CAD receive contributor status with your logo featured on our team website (excluding team apparel).
                </p>
              </div>
              <div className="glass-panel rounded-xl p-5 border border-white/10">
                <p className="font-titillium font-semibold text-xs tracking-[0.18em] uppercase text-aero-light-blue mb-1.5">
                  Title Sponsorship Allocation
                </p>
                <p className="font-lato text-sm text-white/60 leading-relaxed">
                  If the $10,000+ Title tier threshold is not reached by a single sponsor, the next highest donor receives Title Sponsorship privileges.
                </p>
              </div>
            </div>
          </Reveal>
        </MarginWrapper>
      </Section>

      <SectionDivider />

      {/* ═══════════════ SPONSORSHIP PACKAGE ═══════════════ */}
      <Section id="sponsorship-package">
        <MarginWrapper>
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">

            {/* Left — Package info */}
            <Reveal direction="left" className="lg:w-1/2 w-full">
              <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-5 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-aero-yellow" /> Get Started
              </p>
              <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight mb-8">
                SPONSORSHIP<br />PACKAGE
              </h2>
              <p className="font-lato text-lg text-white/65 leading-relaxed mb-10">
                Full details covering sponsorship tiers, benefits, our $35,500 CAD 2026–2027 budget plan, and competition aircraft specs can be found in our sponsorship package.
              </p>
              <a
                href={PACKAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-titillium font-semibold tracking-widest text-sm px-8 py-3.5 uppercase transition-all duration-300 backdrop-blur-sm whitespace-nowrap bg-aero-yellow text-aero-navy border border-aero-yellow hover:bg-white/80 hover:border-white/80 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                View Sponsorship Package
              </a>
            </Reveal>

            {/* Right — Contact card */}
            <Reveal direction="right" className="lg:w-1/2 w-full">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-aero-mid-blue/30 to-aero-yellow/10 rounded-2xl blur-xl" />
                <div className="relative glass-panel rounded-2xl border border-white/10 p-6 sm:p-10 md:p-14">
                  <div className="mb-8 sm:mb-10">
                    <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-3">Let's Get In Touch</p>
                    <h3 className="font-titillium font-semibold text-3xl text-white mb-4">CONTACT US</h3>
                    <p className="font-lato text-white/55 leading-relaxed">
                      Interested in partnering with UBC AeroDesign? We'd love to hear from you. Reach out to start a conversation about how we can work together.
                    </p>
                  </div>

                  <a
                    href="mailto:sponsor@ubcaerodesign.com"
                    className="group inline-flex items-center gap-4 py-4 px-5 sm:py-5 sm:px-8 rounded-xl bg-white/5 border border-white/10 hover:border-aero-yellow/50 hover:bg-aero-yellow/5 transition-all duration-300 w-full"
                  >
                    {/* Mail icon */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-aero-yellow/10 flex items-center justify-center shrink-0 group-hover:bg-aero-yellow/20 transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-aero-yellow">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="font-lato text-xs text-white/40 tracking-widest uppercase mb-1">Email</p>
                      <p className="font-titillium font-semibold text-sm sm:text-base text-aero-yellow group-hover:text-white transition-colors truncate">
                        sponsor@ubcaerodesign.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </Reveal>

          </div>
        </MarginWrapper>
      </Section>

    </div>
  );
}
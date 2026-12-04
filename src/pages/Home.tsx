import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { Button } from './../components/Buttons';
import { MarginWrapper, Section, Reveal, SectionDivider } from './../components/Sections';
import { DISCORD_URL, IS_RECRUITMENT_OPEN } from './../data/recruitment';
import Banner from './../assets/images/backgrounds/UBC AeroDesign Homepage Banner.jpg';
import HomepageCTA from './../assets/images/backgrounds/Homepage CTA.jpg';
import TeamImage from './../assets/images/team/UBC AeroDesign 2025 Competition Team.jpg';
import FlyingPlane from './../assets/images/projects/25 Adv Plane in Flight.jpg';
import Workspace from './../assets/images/team/Workspace.jpg';
import TeamPhoto from './../assets/images/team/2024 Team Photo.jpg';
import OurMission1 from './../assets/images/team/ourmission1.jpg';
import OurMission2 from './../assets/images/team/ourmission2.jpg';
import OurMission3 from './../assets/images/team/ourmission3.jpg';
import SponsorMECH from './../assets/images/sponsors/68c837abdd537cbd43f4bec1_MECH.png';
import SponsorSolidWorks from './../assets/images/sponsors/68c838e3e475174226102175_SolidWorks.png';
import SponsorUBCAPSC from './../assets/images/sponsors/68c839a67597540c9c8f1c6b_UBC_APSC.png';
import SponsorDometic from './../assets/images/sponsors/68c83a2746eb3d04965ccf38_Dometic_-_logo.png';
import SponsorAPC from './../assets/images/sponsors/68c83cabb083bfab4981019a_APC-.png';
import SponsorPMHansen from './../assets/images/sponsors/68c8b215f5f00da141413c53_PMHansen.jpg';
import SponsorMagicBox from './../assets/images/sponsors/68c8b2727d0f64f27957b690_magicBox-p-2000.png';
import SponsorTycorp from './../assets/images/sponsors/68c8b316b083bfab49a2d156_e0dcd8ac2559846d97f96a4eeddd3ef1_tycorp.png';
import SponsorDragonPlate from './../assets/images/sponsors/68c8b36ac567e172d160c585_20e8cfa6b92f38c0fe8a4de9e896ccb2_dragonplate-vertical-light-modified.png';
import SponsorTMotor from './../assets/images/sponsors/68c8b4a2834d882b753fc9c5_807edda0b95c0f78da74dcdb1dec3d77_tmotor.png';
import SponsorSAEBC from './../assets/images/sponsors/68c8b52c25a5c7faca8662fb_SAEBC.png';
import SponsorIGEN from './../assets/images/sponsors/68c8b5b8f6b5b4c943ebc538_IGEN.png';
import SponsorRenegade from './../assets/images/sponsors/68c8b68fd1bfb5aed9c0751e_Renegade.png';
import SponsorAnsys from './../assets/images/sponsors/ansys.png';

const SPONSOR_LOGOS = [
    { src: SponsorMECH, alt: "MECH" },
    { src: SponsorSolidWorks, alt: "SolidWorks" },
    { src: SponsorUBCAPSC, alt: "UBC APSC" },
    { src: SponsorDometic, alt: "Dometic" },
    { src: SponsorAPC, alt: "APC" },
    { src: SponsorPMHansen, alt: "PM Hansen" },
    { src: SponsorMagicBox, alt: "MagicBox" },
    { src: SponsorTycorp, alt: "Tycorp" },
    { src: SponsorDragonPlate, alt: "DragonPlate" },
    { src: SponsorTMotor, alt: "T-Motor" },
    { src: SponsorSAEBC, alt: "SAE BC" },
    { src: SponsorIGEN, alt: "IGEN" },
    { src: SponsorRenegade, alt: "Renegade" },
    { src: SponsorAnsys, alt: "Ansys" },
];

const MISSION_SLIDES = [
    { src: OurMission1 },
    { src: OurMission2 },
    { src: OurMission3 },
];

function MissionCarousel() {
    const [current, setCurrent] = useState(0);
    const total = MISSION_SLIDES.length;
    const prev = () => setCurrent(i => (i - 1 + total) % total);
    const next = () => setCurrent(i => (i + 1) % total);

    return (
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/50">
            {MISSION_SLIDES.map((slide, i) => (
                <div
                    key={i}
                    className={clsx(
                        "absolute inset-0 transition-opacity duration-700",
                        i === current ? "opacity-100 z-10" : "opacity-0 z-0"
                    )}
                >
                    <img src={slide.src} alt="Our Mission" className="w-full h-full object-cover" />
                </div>
            ))}

            <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                </svg>
            </button>

            <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                </svg>
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                {MISSION_SLIDES.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={clsx(
                            "h-1.5 rounded-full transition-all duration-300",
                            i === current ? "bg-white w-6" : "bg-white/40 w-1.5 hover:bg-white/70"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}

/* ── Home Page ─────────────────────────────── */
export default function Home() {

    useEffect(() => {
        document.title = 'UBC AeroDesign';
    }, []);

    return (
        <div className="min-h-screen bg-aero-navy">
            {/* ═══════════════ HERO ═══════════════ */}
            <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[kenburns_20s_ease-out_forwards]"
                    style={{ backgroundImage: `url('${Banner}')`, backgroundPosition: '2% 35%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#06121f]/80 via-[#06121f]/50 to-[#06121f]" />
                <div className="absolute inset-0 bg-aero-mid-blue/20 mix-blend-overlay" />

                <MarginWrapper className="relative z-10 pt-32 pb-20">
                    <div className="max-w-3xl">
                        <Reveal direction="up" delay={0.1}>
                            <div className="inline-flex items-center gap-4 mb-6">
                                <span className="w-12 h-[1px] bg-aero-yellow"></span>
                                <span className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-xs">Since 1992</span>
                            </div>
                        </Reveal>

                        <Reveal direction="up" delay={0.2}>
                            <h1 className="font-titillium font-semibold text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8 text-glow">
                                FLY. <br className="hidden md:block" />
                                LEARN. <br className="hidden md:block" />
                                COMPETE.
                            </h1>
                        </Reveal>

                        <Reveal direction="up" delay={0.3}>
                            <p className="font-lato text-lg md:text-xl text-white/70 max-w-lg mb-12 leading-relaxed">
                                Engineering tomorrow's aircraft at the University of British Columbia. Building advanced radio-controlled and autonomous aircraft.
                            </p>
                        </Reveal>

                        <Reveal direction="up" delay={0.4}>
                            <div className="flex flex-wrap gap-6">
                                <Button destination="/recruitment" value="Join The Team" variant="primary" />
                                <Button destination="https://donate.give.ubc.ca/page/80953/donate/1?transaction.dirgift=UBC+AeroDesign%20O112" target="_blank" value="Support Us" variant="outline" />
                            </div>
                        </Reveal>
                    </div>
                </MarginWrapper>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
                    <span className="font-lato text-xs tracking-widest uppercase text-white">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
                </div>
            </section>

            {/* ═══════════════ MISSION ═══════════════ */}
            <Section className="relative z-20 -mt-10 overflow-hidden">
                <MarginWrapper className="relative z-10">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                        {/* Left — Image Carousel */}
                        <Reveal direction="left" className="lg:w-1/2 w-full">
                            <MissionCarousel />
                        </Reveal>

                        {/* Right — Heading + Mission Items */}
                        <div className="lg:w-1/2 flex flex-col">
                            <Reveal direction="right">
                                <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-4">
                                    <span className="w-8 h-[1px] bg-aero-yellow" /> What Drives Us
                                </p>
                                <h2 className="font-titillium font-semibold text-5xl md:text-6xl text-white leading-tight mb-6">
                                    OUR MISSION
                                </h2>
                            </Reveal>

                            <Reveal delay={0.1}>
                                <div className="py-6 border-b border-white/10 flex gap-5 items-start">
                                    <span className="font-titillium font-semibold text-aero-light-blue text-lg mt-0.5 shrink-0 opacity-60">01</span>
                                    <div>
                                        <h3 className="font-titillium font-semibold text-xl text-white tracking-wide mb-1.5">FLY</h3>
                                        <p className="font-lato text-white/55 leading-relaxed">
                                            Flight is our forefront. We engineer, build, and fly aircraft and avionics yearly, capturing the essence of aerospace innovation.
                                        </p>
                                    </div>
                                </div>
                            </Reveal>

                            <Reveal delay={0.2}>
                                <div className="py-6 border-b border-white/10 flex gap-5 items-start">
                                    <span className="font-titillium font-semibold text-aero-light-blue text-lg mt-0.5 shrink-0 opacity-60">02</span>
                                    <div>
                                        <h3 className="font-titillium font-semibold text-xl text-white tracking-wide mb-1.5">LEARN</h3>
                                        <p className="font-lato text-white/55 leading-relaxed">
                                            Education is our bedrock. We're a resource, fostering learning opportunities across diverse engineering fields.
                                        </p>
                                    </div>
                                </div>
                            </Reveal>

                            <Reveal delay={0.3}>
                                <div className="py-6 flex gap-5 items-start">
                                    <span className="font-titillium font-semibold text-aero-yellow text-lg mt-0.5 shrink-0 opacity-60">03</span>
                                    <div>
                                        <h3 className="font-titillium font-semibold text-xl text-white tracking-wide mb-1.5">COMPETE</h3>
                                        <p className="font-lato text-white/55 leading-relaxed">
                                            Competition propels us. We strive for top honors at the SAE Aero Design competition, igniting triumphs across our team.
                                        </p>
                                    </div>
                                </div>
                            </Reveal>

                        </div>
                    </div>
                </MarginWrapper>
            </Section>

            <SectionDivider />

            {/* ═══════════════ TEAM IMAGE ═══════════════ */}
            <Section>
                <MarginWrapper>
                    <Reveal className="mb-10">
                        <div className="mb-8">
                            <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-3 flex items-center gap-4">
                                <span className="w-8 h-[1px] bg-aero-yellow" /> SAE Aero Design East 2026
                            </p>
                            <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight">
                                2026 PODIUM RESULTS
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Advanced Class — Light Fury */}
                            <div className="glass-panel rounded-2xl p-6 md:p-8 border border-white/10 relative overflow-hidden">
                                <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-400/10 blur-3xl rounded-full pointer-events-none" />
                                <div className="flex items-baseline justify-between gap-4 mb-5">
                                    <span className="font-lato text-xs tracking-[0.2em] uppercase text-white/60">Advanced Class</span>
                                    <span className="font-titillium font-semibold text-lg text-white tracking-wide">Light Fury</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="rounded-xl p-4 bg-amber-400/10 border border-amber-400/40 shadow-[0_0_24px_rgba(251,191,36,0.16)]">
                                        <div className="font-titillium font-semibold text-3xl md:text-4xl text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]">
                                            1st Place
                                        </div>
                                        <div className="font-lato text-xs tracking-[0.18em] uppercase text-amber-100/85 mt-1">
                                            Flight Score
                                        </div>
                                    </div>
                                    <div className="rounded-xl p-4 bg-slate-300/10 border border-slate-300/40 shadow-[0_0_24px_rgba(226,232,240,0.14)]">
                                        <div className="font-titillium font-semibold text-3xl md:text-4xl text-white drop-shadow-[0_0_10px_rgba(226,232,240,0.55)]">
                                            2nd Place
                                        </div>
                                        <div className="font-lato text-xs tracking-[0.18em] uppercase text-slate-100/85 mt-1">
                                            Overall
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Micro Class — Toothless */}
                            <div className="glass-panel rounded-2xl p-6 md:p-8 border border-white/10 relative overflow-hidden">
                                <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-400/10 blur-3xl rounded-full pointer-events-none" />
                                <div className="flex items-baseline justify-between gap-4 mb-5">
                                    <span className="font-lato text-xs tracking-[0.2em] uppercase text-white/60">Micro Class</span>
                                    <span className="font-titillium font-semibold text-lg text-white tracking-wide">Toothless</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="rounded-xl p-4 bg-amber-400/10 border border-amber-400/40 shadow-[0_0_24px_rgba(251,191,36,0.16)]">
                                        <div className="font-titillium font-semibold text-3xl md:text-4xl text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]">
                                            1st Place
                                        </div>
                                        <div className="font-lato text-xs tracking-[0.18em] uppercase text-amber-100/85 mt-1">
                                            Presentation
                                        </div>
                                    </div>
                                    <div className="rounded-xl p-4 bg-slate-300/10 border border-slate-300/40 shadow-[0_0_24px_rgba(226,232,240,0.14)]">
                                        <div className="font-titillium font-semibold text-3xl md:text-4xl text-white drop-shadow-[0_0_10px_rgba(226,232,240,0.55)]">
                                            2nd Place
                                        </div>
                                        <div className="font-lato text-xs tracking-[0.18em] uppercase text-slate-100/85 mt-1">
                                            Design Report
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal className="relative group rounded-3xl overflow-hidden">
                        <div className="absolute inset-0 bg-aero-mid-blue mix-blend-overlay opacity-20 group-hover:opacity-0 transition-opacity duration-700 z-10" />
                        <img
                            src={TeamImage}
                            alt="UBC AeroDesign 2026 Competition Team"
                            className="w-full h-[500px] object-cover rounded-3xl transform group-hover:scale-105 transition-transform duration-1000 grayscale-[20%] group-hover:grayscale-0"
                        />
                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#06121f] to-transparent z-20">
                            <p className="font-titillium font-semibold text-2xl text-white">2026 Competition Team</p>
                        </div>
                    </Reveal>
                </MarginWrapper>
            </Section>




{/* ═══════════════ SPONSORS ═══════════════ */}
            <section className="py-12 border-y border-white/5 bg-[#06121f]/50 overflow-hidden">
                <p className="font-titillium font-semibold text-white/40 tracking-[0.25em] uppercase text-xs mb-8 text-center">
                    Our Partners
                </p>
                <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                    <div className="animate-marquee flex items-center gap-10 md:gap-14" style={{ width: 'max-content' }}>
                        {[...SPONSOR_LOGOS, ...SPONSOR_LOGOS].map((logo, i) => (
                            <Link
                                key={i}
                                to="/sponsor"
                                className="group px-4 py-2 rounded-xl border border-transparent hover:border-white/20 hover:bg-white/5 transition-all duration-300 shrink-0 flex items-center justify-center"
                            >
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-12 md:h-14 object-contain opacity-100 transition-transform duration-300 group-hover:scale-110 logo-white-outline"
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ CTA ═══════════════ */}
            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-24">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed opacity-75"
                    style={{ backgroundImage: `url('${HomepageCTA}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06121f] via-[#06121f]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#06121f] via-transparent to-[#06121f]" />

                <div className="relative z-10 text-center px-6">
                    <Reveal direction="up">
                        <h2 className="font-titillium font-semibold text-5xl md:text-7xl text-white mb-8 text-glow">READY TO TAKE FLIGHT?</h2>
                        <div className="flex flex-wrap justify-center gap-5">
                            {IS_RECRUITMENT_OPEN ? (
                                <Button destination="/recruitment" value="APPLY" variant="yellow" className="text-lg px-12 py-4" />
                            ) : (
                                <Button destination={DISCORD_URL} target="_blank" value="JOIN DISCORD" variant="yellow" className="text-lg px-12 py-4" />
                            )}
                            <Button destination="/sponsor" value="SPONSOR US" variant="outline" className="text-lg px-12 py-4" />
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
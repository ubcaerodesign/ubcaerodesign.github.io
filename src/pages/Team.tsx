import { useEffect } from 'react';
import clsx from 'clsx';
import { Button } from './../components/Buttons';
import { MarginWrapper, Section, Reveal, SectionDivider } from './../components/Sections';
import TeamPhoto from './../assets/images/team/2026 Team Photo.jpg';
import TeamBreakdown from './../assets/images/team/Team Breakdown.svg';
import MemberPlaceholder from './../assets/members/placeholder.svg';
import MemberEvanComba from './../assets/members/evan_comba.webp';
import MemberColtenRockford from './../assets/members/colten_rockford.webp';
import MemberJustinYoon from './../assets/members/justin_yoon.webp';
import MemberElijahStewart from './../assets/members/elijah_stewart.webp';
import MemberMelodyLeung from './../assets/members/melody_leung.webp';
import MemberAdrianSuhenda from './../assets/members/adrian_suhenda.webp';
import MemberArshiaSorourian from './../assets/members/arshia_sorourian.webp';
import MemberPasinduRathnayakaMudiyanselage from './../assets/members/pasindu_rathnayaka_mudiyanselage.webp';
import MemberMaryamHosseini from './../assets/members/maryam_hosseini.webp';
import MemberAveryLee from './../assets/members/avery_lee.webp';
import MemberGabrielLee from './../assets/members/gabriel_lee.webp';
import MemberRycelMartos from './../assets/members/rycel_martos.webp';
import MemberNathanNgai from './../assets/members/nathan_ngai.webp';
import MemberWinstonLin from './../assets/members/winston_lin.webp';
import MemberSelinaLi from './../assets/members/selina_li.webp';
import MemberPrabhnoorBoparai from './../assets/members/prabhnoor_boparai.webp';
import MemberMarvinChen from './../assets/members/marvin_chen.webp';
import MemberMckennaWhite from './../assets/members/mckenna_white.webp';
import MemberSebastianForrest from './../assets/members/sebastian_forrest.webp';
import MemberWinstonLi from './../assets/members/winston_li.webp';
import memberLeoLin from './../assets/members/leo_lin.webp';
import memberIsaacSantos from './../assets/members/isaac_santos.webp';
import memberOwenBaldwin from './../assets/members/owen_baldwin.webp';
import memberJerryWang from './../assets/members/jerry_wang.webp';
import memberJordanChong from './../assets/members/jordan_chong.webp';
import memberHouzeGuo from './../assets/members/houze_guo.webp';
import memberAlexSung from './../assets/members/alex_sung.webp';
import memberDianaUrbanczyk from './../assets/members/diana_urbanczyk.webp';
import memberMyronWiebe from './../assets/members/myron_wiebe.webp';
import memberStefanDmitrovic from './../assets/members/stefan_dmitrovic.webp';
import memberEthanDart from './../assets/members/ethan_dart.webp';
import memberWilfordLiu from './../assets/members/wilford_liu.webp';
import memberSandraZhang from './../assets/members/sandra_zhang.webp';
import memberAmandaHuang from './../assets/members/amanda_huang.webp';
import memberEmmaGao from './../assets/members/emma_gao.webp';
import memberTonyXu from './../assets/members/tony_xu.webp';
import memberDipanshJoshi from './../assets/members/dipansh_joshi.webp';
import memberWeymenKoo from './../assets/members/weymen_koo.webp';
import memberMatthewSeanSugiamto from './../assets/members/matthew_sean_sugiamto.webp';
import memberAuroraRolfe from './../assets/members/aurora_rolfe.webp';
import memberCodyLiu from './../assets/members/cody_liu.webp';
import memberEricWang from './../assets/members/eric_wang.webp';
import memberLachlanBiersteker from './../assets/members/lachlan_biersteker.webp';
import memberEthanZhang from './../assets/members/ethan_zhang.webp';
import memberStephanieChang from './../assets/members/stephanie_chang.webp';
import memberAydenNguyen from './../assets/members/ayden_nguyen.webp';
import memberRadmanYaghoobiVayeghan from './../assets/members/radman_yaghoobi_vayeghan.webp';
import memberSamSalehi from './../assets/members/sam_salehi.webp';
import memberRonKitainik from './../assets/members/ron_kitainik.webp';
import memberInderveerSidhu from './../assets/members/inderveer_sidhu.webp';
import memberAmjadYaghi from './../assets/members/amjad_yaghi.webp';
import memberYoussefKahil from './../assets/members/youssef_kahil.webp';
import memberVukTacic from './../assets/members/vuk_tacic.webp';
import memberJasperWang from './../assets/members/jasper_wang.webp';
import memberKyleShek from './../assets/members/kyle_shek.webp';
import memberEthanSu from './../assets/members/ethan_su.webp';
import memberVictorWu from './../assets/members/victor_wu.webp';
import memberJonathanChen from './../assets/members/jonathan_chen.webp';

type Member = {
  name: string;
  role: string;
  tags?: string[];
  photo?: string;
};

const TEAM_ROSTER = {
  season: '2026/27',
  captain: { name: 'Evan Comba', role: 'Captain', photo: MemberEvanComba },
  divisions: [
    {
      name: 'Micro Class',
      director: { name: 'Colten Rockford', role: 'Director', photo: MemberColtenRockford },
      subteams: [
        {
          name: 'MCR Fuselage',
          members: [
            { name: 'Justin Yoon', role: 'Lead', photo: MemberJustinYoon},
            { name: 'Elijah Stewart', role: 'Lead', photo: MemberElijahStewart},
            { name: 'Melody Leung', role: 'Member', photo: MemberMelodyLeung},
            { name: 'Benjamin Chen', role: 'Member' },
            { name: 'Adrian Suhenda', role: 'Member', photo: MemberAdrianSuhenda},
            { name: 'Arshia Sorourian', role: 'Member', photo: MemberArshiaSorourian},
            { name: 'Pasindu Rathnayaka Mudiyanselage', role: 'Member', photo: MemberPasinduRathnayakaMudiyanselage},
            { name: 'Maryam Hosseini', role: 'Member', photo: MemberMaryamHosseini},
            { name: 'Avery Lee', role: 'Member', photo: MemberAveryLee},            
          ],
        },
        {
          name: 'MCR Airfoils',
          members: [
            { name: 'Gabriel Lee', role: 'Lead', photo: MemberGabrielLee},
            { name: 'Rycel Martos', role: 'Lead', photo: MemberRycelMartos },
            { name: 'Nathan Ngai', role: 'Member', photo: MemberNathanNgai },
            { name: 'Winston Lin', role: 'Member', photo: MemberWinstonLin },
            { name: 'Selina Li', role: 'Member', photo: MemberSelinaLi },
            { name: 'Prabhnoor Boparai', role: 'Member', photo: MemberPrabhnoorBoparai },
            { name: 'Marvin Chen', role: 'Member', photo: MemberMarvinChen },
            { name: 'Mckenna White', role: 'Member', photo: MemberMckennaWhite },
            { name: 'Sebastian Forrest', role: 'Member', photo: MemberSebastianForrest },
          ],
        },
      ],
    },
    {
      name: 'Advanced Class',
      director: { name: 'Winston Li', role: 'Director', photo: MemberWinstonLi },
      subteams: [
        {
          name: 'ADV Fuselage',
          members: [
            { name: 'Joseph Estante', role: 'Advisor' },
            { name: 'Quinn Kalheim', role: 'Advisor' },
            { name: 'Japanjot Dhaliwal', role: 'Advisor' },
            { name: 'Leo Lin', role: 'Lead', photo: memberLeoLin },
            { name: 'Isaac Santos', role: 'Lead', photo: memberIsaacSantos },
            { name: 'Owen Baldwin', role: 'Member', photo: memberOwenBaldwin },
            { name: 'Jerry Wang', role: 'Member', photo: memberJerryWang },
            { name: 'Peter Wang', role: 'Member' },
            { name: 'Jordan Chong', role: 'Member', photo: memberJordanChong },
            { name: 'Houze Guo', role: 'Member', photo: memberHouzeGuo },
            { name: 'Alex Sung', role: 'Member', photo: memberAlexSung },
          ],
        },
        {
          name: 'ADV Airfoils',
          members: [
            { name: 'Diana Urbanczyk', role: 'Lead', photo: memberDianaUrbanczyk },
            { name: 'Myron Wiebe', role: 'Lead', tags: ['Pilot'], photo: memberMyronWiebe },
            { name: 'Stefan Dmitrovic', role: 'Member', photo: memberStefanDmitrovic },
            { name: 'Yuriel Dimayacyac', role: 'Member' },
            { name: 'Ethan Dart', role: 'Member', photo: memberEthanDart },
            { name: 'Wilford Liu', role: 'Member', photo: memberWilfordLiu },
            { name: 'Sandra Zhang', role: 'Member', photo: memberSandraZhang },
            { name: 'Amanda Huang', role: 'Member', photo: memberAmandaHuang },
            { name: 'Emma Gao', role: 'Member', photo: memberEmmaGao },
            { name: 'Tony Xu', role: 'Member', photo: memberTonyXu },
            { name: 'Dipansh Joshi', role: 'Member', photo: memberDipanshJoshi },
          ],
        },
      ],
    },
    {
      name: 'Avionics',
      director: { name: 'Andrew Yeh', role: 'Director' },
      subteams: [
        {
          name: 'AVI Hardware',
          members: [
            { name: 'Ella Yan', role: 'Advisor' },
            { name: 'Weymen Koo', role: 'Lead', photo: memberWeymenKoo },
            { name: 'Matthew Sean Sugiamto', role: 'Lead', photo: memberMatthewSeanSugiamto },
            { name: 'Aurora Rolfe', role: 'Lead', photo: memberAuroraRolfe },
            { name: 'Cody Liu', role: 'Member', photo: memberCodyLiu },
            { name: 'Eric Wang', role: 'Member', photo: memberEricWang },
            { name: 'Lachlan Biersteker', role: 'Member', photo: memberLachlanBiersteker },
            { name: 'Ethan Zhang', role: 'Member', photo: memberEthanZhang },
            { name: 'Stephanie Chang', role: 'Member', photo: memberStephanieChang },
          ],
        },
        {
          name: 'AVI Flight Software',
          members: [
            { name: 'Ayden Nguyen', role: 'Lead', photo: memberAydenNguyen },
            { name: 'Radman Yaghoobi Vayeghan', role: 'Lead', photo: memberRadmanYaghoobiVayeghan },
            { name: 'Sam Salehi', role: 'Lead', photo: memberSamSalehi },
            { name: 'Sina Mahdavi', role: 'Member' },
            { name: 'Govind Suresh', role: 'Member' },
            { name: 'Ron Kitainik', role: 'Member', photo: memberRonKitainik },
            { name: 'Inderveer Sidhu', role: 'Member', photo: memberInderveerSidhu },
            { name: 'Amjad Yaghi', role: 'Member', photo: memberAmjadYaghi },
            { name: 'Youssef Kahil', role: 'Member', photo: memberYoussefKahil },
            { name: 'Vuk Tacic', role: 'Member', photo: memberVukTacic },
            { name: 'Jasper Wang', role: 'Member', photo: memberJasperWang },
            { name: 'Kyle Shek', role: 'Member', photo: memberKyleShek },
          ],
        },
        {
          name: 'AVI Ground Software',
          members: [
            { name: 'Ethan Su', role: 'Lead', photo: memberEthanSu },
            { name: 'Anas Ahmed', role: 'Lead' },
            { name: 'Jefferson Abraham Dermawan', role: 'Member' },
            { name: 'Victor Wu', role: 'Member', photo: memberVictorWu },
            { name: 'Jonathan Chen', role: 'Member', photo: memberJonathanChen },
          ],
        },
      ],
    },
    {
      name: 'Admin',
      subteams: [
        {
          name: 'External',
          members: [
            { name: 'Tvisha Shrikant', role: 'Lead' },
            { name: 'Sara Qaimari', role: 'Lead' },
            { name: 'Amara Gatzke', role: 'Member' },          
          ],
        },
        {
          name: 'Finance',
          members: [
            { name: 'Vansh Sharma', role: 'Lead' },
            { name: 'Harshit Sethi', role: 'Member' },
          ],
        },
        {
          name: 'Marketing',
          members: [
            { name: 'Amanda Yang', role: 'Advisor' },
            { name: 'Myra Yu', role: 'Lead' },
            { name: 'Ryan Xu', role: 'Lead' },
          ],
        },
      ],
    },
  ],
};

const SHOW_PHOTOS = true;

const MemberCard = ({ member, isDirector = false }: { member: Member; isDirector?: boolean }) => {
  const isDirectorTier = isDirector || member.role === 'Director';
  const isLeadTier = !isDirectorTier && member.role === 'Lead';
  const isBoss = isDirectorTier;
  const tierClass = 'boss-glow-director';

  const cardBody = (
    <div
      className={clsx(
        'relative flex items-center gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300',
        isBoss
          ? `boss-glow-card ${tierClass} hover:bg-[#0d2238]/95`
          : isLeadTier
            ? 'bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20'
            : 'hover:bg-white/5 border border-transparent hover:border-white/10'
      )}
    >
      {SHOW_PHOTOS && (
        <div
          className={`relative shrink-0 overflow-hidden rounded-full ${isDirector ? 'w-16 h-16 md:w-20 md:h-20' : 'w-12 h-12 md:w-14 md:h-14'} bg-white/5 border border-white/10 flex items-center justify-center text-white/50`}
        >
          {member.photo ? (
            <img src={member.photo} alt={member.name} className="w-full h-full object-cover object-[center_30%]" />
          ) : (
            <img src={MemberPlaceholder} alt="Placeholder" className="w-1/2 h-1/2 opacity-50" />
          )}
        </div>
      )}
      <div className="min-w-0">
        <p className={`font-titillium font-semibold text-white break-words ${isDirector ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>{member.name}</p>
        <div className="inline-flex flex-wrap items-center gap-1.5 mt-1">
          <p className={`font-lato text-aero-yellow uppercase tracking-widest ${isDirector ? 'text-xs md:text-sm' : 'text-[10px] md:text-xs'}`}>{member.role}</p>
          {member.tags?.map((tag) => (
            <span
              key={tag}
              className="font-titillium font-semibold text-[9px] md:text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-full bg-aero-light-blue/15 text-aero-light-blue border border-aero-light-blue/35 leading-none"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  if (!isBoss) return cardBody;

  return (
    <div className="relative isolate rounded-xl group/boss">
      <div aria-hidden="true" className={clsx('boss-glow-aura rounded-xl', tierClass)} />
      {cardBody}
    </div>
  );
};

/* ── Team Page ──────────────────────────── */
export default function Team() {

  useEffect(() => {
    document.title = 'Team – UBC AeroDesign';
  }, []);

  return (
    <div className="min-h-screen bg-[#06121f]">
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-[85vh] sm:min-h-screen flex flex-col items-center justify-end overflow-hidden pb-14 sm:pb-16">
        {/* Full-screen team photo */}
        <div className="absolute inset-0">
          <img src={TeamPhoto} alt="UBC AeroDesign Team" className="w-full h-full object-cover"/>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, #06121f 0%, rgba(6,18,31,0.85) 20%, rgba(6,18,31,0.4) 32%, transparent 70%)',
            }}
          />
        </div>

        {/* Centered bottom text */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <Reveal direction="up" delay={0.1}>
            <h1 className="font-titillium font-semibold text-5xl md:text-6xl lg:text-7xl text-white leading-none mb-5">
              OUR TEAM
            </h1>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <p className="font-titillium font-semibold text-white/60 tracking-[0.22em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-6 sm:mb-8">
              Engineering Tomorrow's Aircraft Through Collaboration
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <p className="font-lato text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              UBC AeroDesign is a passionate and diverse group of students dedicated to advancing aerospace innovation. By fostering collaboration across disciplines, we provide a supportive environment where members develop technical and professional skills — from aerodynamics to avionics.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ TEAM STRUCTURE ═══════════════ */}
      <Section id="structure">
        <MarginWrapper>
          <Reveal className="mb-12 sm:mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-aero-yellow" /> Organization
                </p>
                <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight">
                  TEAM STRUCTURE
                </h2>
              </div>
              <p className="font-lato text-white/40 text-sm max-w-xs leading-relaxed">
                Our team is organized into four divisions spanning technical and administrative functions.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden mb-12 sm:mb-16">
              <div className="bg-[#06121f] p-6 sm:p-10 group hover:bg-aero-dark-blue transition-colors duration-300">
                <div className="font-titillium font-semibold text-6xl sm:text-7xl text-white/10 mb-4 group-hover:text-white/20 transition-colors">4</div>
                <h3 className="font-titillium font-semibold text-2xl text-white mb-2">Divisions</h3>
                <p className="font-lato text-sm text-white/45 leading-relaxed">Admin, Micro Mechanical (MCR), Advanced Mechanical (ADV), and Avionics (AVI) — each tackling distinct mission profiles or responsibilities.</p>
              </div>

              <div className="bg-[#06121f] p-6 sm:p-10 group hover:bg-aero-dark-blue transition-colors duration-300 md:border-l border-white/5">
                <div className="font-titillium font-semibold text-6xl sm:text-7xl text-aero-light-blue/20 mb-4 group-hover:text-aero-light-blue/40 transition-colors">7</div>
                <h3 className="font-titillium font-semibold text-2xl text-white mb-2">Technical Subteams</h3>
                <p className="font-lato text-sm text-white/45 leading-relaxed mb-6">MCR Airfoils, MCR Fuselage, ADV Airfoils, ADV Fuselage, AVI Firmware, AVI Software, and AVI Hardware.</p>
                <Button
                  destination="https://docs.google.com/document/d/1ahthGpZLPvIFjUyVyWzKAlZ3vAwBbXZmII8U_2bRQhY/edit?tab=t.0"
                  target="_blank"
                  value="View Roles"
                  variant="outline"
                />
              </div>

              <div className="bg-[#06121f] p-6 sm:p-10 group hover:bg-aero-dark-blue transition-colors duration-300 md:border-l border-white/5">
                <div className="font-titillium font-semibold text-6xl sm:text-7xl text-aero-yellow/20 mb-4 group-hover:text-aero-yellow/40 transition-colors">7</div>
                <h3 className="font-titillium font-semibold text-2xl text-white mb-2">Admin Subteams</h3>
                <p className="font-lato text-sm text-white/45 leading-relaxed mb-6">Finance, Flight Operations, Marketing, PR & Events, Safety, Sponsorship, and Workspace.</p>
                <Button
                  destination="https://docs.google.com/document/d/11nuN9A19SKlHK72HhKCBtdl82eV85YTqr5dZ9A6U-kU/edit?tab=t.0"
                  target="_blank"
                  value="View Roles"
                  variant="outline"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass-panel rounded-2xl p-5 sm:p-8 md:p-12 flex justify-center">
              <img
                src={TeamBreakdown}
                alt="Team Breakdown"
                className="w-full max-w-[900px] opacity-85"
              />
            </div>
          </Reveal>
        </MarginWrapper>
      </Section>

      {/* ═══════════════ 2026/2027 TEAM ═══════════════ */}
      <Section id="members" className="pt-16 sm:pt-24 pb-16">
        <MarginWrapper>
          <Reveal>
            <div className="mb-12 sm:mb-16 text-center max-w-2xl mx-auto">
              <p className="font-titillium font-semibold text-aero-yellow tracking-[0.2em] uppercase text-sm mb-4">
                Our People
              </p>
              <h2 className="font-titillium font-semibold text-4xl md:text-5xl text-white leading-tight mb-6">
                MEET THE {TEAM_ROSTER.season.toUpperCase()} TEAM
              </h2>
            </div>
          </Reveal>

          {/* Captain */}
          <Reveal delay={0.1}>
            <div className="flex justify-center mb-16 sm:mb-20">
              <div className="relative isolate rounded-3xl w-full max-w-2xl group/boss">
                <div aria-hidden="true" className="boss-glow-aura boss-glow-captain rounded-3xl" />
                <div className="relative glass-panel boss-glow-card boss-glow-captain p-6 sm:p-8 md:p-12 rounded-3xl w-full">
                  <div className="flex flex-col items-center text-center">
                    <p className="font-titillium font-semibold text-white/40 tracking-[0.2em] uppercase text-sm mb-8 flex items-center gap-4">
                      <span className="w-8 h-[1px] bg-white/20" /> Leadership <span className="w-8 h-[1px] bg-white/20" />
                    </p>
                    {SHOW_PHOTOS && (
                      <div className="relative overflow-hidden rounded-full w-32 h-32 md:w-40 md:h-40 bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                        {TEAM_ROSTER.captain.photo ? (
                          <img src={TEAM_ROSTER.captain.photo} alt={TEAM_ROSTER.captain.name} className="w-full h-full object-cover object-[center_30%]" />
                        ) : (
                          <img src={MemberPlaceholder} alt="Placeholder" className="w-1/2 h-1/2 opacity-50" />
                        )}
                      </div>
                    )}
                    <h3 className="font-titillium font-semibold text-3xl text-white mb-2">{TEAM_ROSTER.captain.name}</h3>
                    <p className="font-lato text-aero-yellow uppercase tracking-widest">{TEAM_ROSTER.captain.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Divisions */}
          <div className="space-y-16 sm:space-y-24">
            {TEAM_ROSTER.divisions.map((division, divIdx) => (
              <Reveal key={division.name} delay={0.1 + divIdx * 0.1}>
                <div className="relative">
                  {/* Division Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 sm:pb-8 mb-8 sm:mb-12 gap-6">
                    <div>
                      <h3 className="font-titillium font-semibold text-3xl md:text-4xl text-white mb-2">
                        {division.name} Division
                      </h3>
                    </div>
                    {division.director && (
                      <div className="md:text-right">
                        <MemberCard member={division.director} isDirector={true} />
                      </div>
                    )}
                  </div>

                  {/* Subteams */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
                    {division.subteams.map((subteam, subIdx) => {
                      const isCenteredOddCard =
                        division.subteams.length % 2 === 1 &&
                        subIdx === division.subteams.length - 1;

                      return (
                        <div
                          key={subteam.name}
                          className={clsx(
                            'glass-panel p-5 sm:p-8 rounded-2xl',
                            isCenteredOddCard && 'lg:col-span-2 lg:w-[calc(50%-1.5rem)] lg:mx-auto'
                          )}
                        >
                          <h4 className="font-titillium font-semibold text-xl text-white mb-6 flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-aero-light-blue" />
                            {subteam.name}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            {subteam.members.map((member) => (
                              <MemberCard key={member.name} member={member} />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </MarginWrapper>
      </Section>

      <SectionDivider />

    </div>
  );
}
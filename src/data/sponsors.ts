import SponsorUBCAPSC from '../assets/images/sponsors/ubc_apsc.png';
import SponsorCoastalDrone from '../assets/images/sponsors/coastal_drone.png';
import SponsorXometry from '../assets/images/sponsors/xometry.png';
import SponsorMECH from '../assets/images/sponsors/ubc_mech.png';
import SponsorPMHansen from '../assets/images/sponsors/pm_hansen.jpg';
import SponsorAnsys from '../assets/images/sponsors/ansys.png';
import SponsorTMotor from '../assets/images/sponsors/tmotor.png';
import SponsorIGEN from '../assets/images/sponsors/ubc_igen.png';
import SponsorDroneDynamics from '../assets/images/sponsors/drone_dynamics.png';
import SponsorRockWest from '../assets/images/sponsors/rock_west_composites.png';
import SponsorFiberTek from '../assets/images/sponsors/fiber_tek.png';
import SponsorRenegade from '../assets/images/sponsors/renegade.png';

export type SponsorTierKey =
  | 'title'
  | 'platinum'
  | 'gold'
  | 'silver'
  | 'bronze'
  | 'contributor';

export interface SponsorLogo {
  src: string;
  alt: string;
  url?: string;
  tier?: SponsorTierKey;
  isJpg?: boolean;
}

const TIER_PRIORITY: Record<SponsorTierKey, number> = {
  title: 0,
  platinum: 1,
  gold: 2,
  silver: 3,
  bronze: 4,
  contributor: 5,
};

const RAW_SPONSOR_LOGOS: SponsorLogo[] = [
  { src: SponsorUBCAPSC, alt: 'UBC Applied Science', url: 'https://apsc.ubc.ca/', tier: 'title' },
  { src: SponsorCoastalDrone, alt: 'Coastal Drone', url: 'https://coastaldrone.co/', tier: 'platinum' },
  { src: SponsorXometry, alt: 'Xometry', url: 'https://www.xometry.com/', tier: 'platinum' },
  { src: SponsorMECH, alt: 'UBC Mechanical Engineering', url: 'https://mech.ubc.ca/', tier: 'silver' },
  { src: SponsorPMHansen, alt: 'P.M. Hansen Ltd.', url: 'https://pmhansen.esamco.com/', tier: 'bronze', isJpg: true },
  { src: SponsorTMotor, alt: 'T-Motor', url: 'https://en.tmotor.com/', tier: 'contributor' },
  { src: SponsorIGEN, alt: 'UBC Integrated Engineering', url: 'https://www.integratedengineers.ca/', tier: 'contributor' },
  { src: SponsorDroneDynamics, alt: 'Drone Dynamics', url: 'https://dronedynamics.ca/', tier: 'contributor' },
  { src: SponsorRockWest, alt: 'Rock West Composites', url: 'https://www.rockwestcomposites.com/', tier: 'contributor' },
  { src: SponsorRenegade, alt: 'Renegade Flyers', url: 'https://www.renegadeflyers.club/', tier: 'contributor' },
  { src: SponsorAnsys, alt: 'Ansys', url: 'https://www.ansys.com/' },
  { src: SponsorFiberTek, alt: 'Fiber-Tek', url: 'https://fibertek.ca/' },
];

export const SPONSOR_LOGOS: SponsorLogo[] = [...RAW_SPONSOR_LOGOS].sort(
  (a, b) => (a.tier ? TIER_PRIORITY[a.tier] : 6) - (b.tier ? TIER_PRIORITY[b.tier] : 6)
);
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

export interface SponsorLogo {
  src: string;
  alt: string;
  url?: string;
  isJpg?: boolean;
}

export const SPONSOR_LOGOS: SponsorLogo[] = [
  { src: SponsorUBCAPSC, alt: 'UBC Applied Science', url: 'https://apsc.ubc.ca/' },
  { src: SponsorCoastalDrone, alt: 'Coastal Drone', url: 'https://coastaldrone.co/' },
  { src: SponsorXometry, alt: 'Xometry', url: 'https://www.xometry.com/' },
  { src: SponsorMECH, alt: 'UBC Mechanical Engineering', url: 'https://mech.ubc.ca/' },
  { src: SponsorPMHansen, alt: 'P.M. Hansen Ltd.', url: 'https://pmhansen.esamco.com/', isJpg: true },
  { src: SponsorAnsys, alt: 'Ansys', url: 'https://www.ansys.com/' },
  { src: SponsorTMotor, alt: 'T-Motor', url: 'https://en.tmotor.com/' },
  { src: SponsorIGEN, alt: 'UBC Integrated Engineering', url: 'https://www.integratedengineers.ca/' },
  { src: SponsorDroneDynamics, alt: 'Drone Dynamics', url: 'https://dronedynamics.ca/' },
  { src: SponsorRockWest, alt: 'Rock West Composites', url: 'https://www.rockwestcomposites.com/' },
  { src: SponsorFiberTek, alt: 'Fiber-Tek', url: 'https://fibertek.ca/' },
  { src: SponsorRenegade, alt: 'Renegade Flyers', url: 'https://www.renegadeflyers.club/' },
];
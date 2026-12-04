import SponsorMECH from '../assets/images/sponsors/68c837abdd537cbd43f4bec1_MECH.png';
import SponsorSolidWorks from '../assets/images/sponsors/68c838e3e475174226102175_SolidWorks.png';
import SponsorUBCAPSC from '../assets/images/sponsors/68c839a67597540c9c8f1c6b_UBC_APSC.png';
import SponsorDometic from '../assets/images/sponsors/68c83a2746eb3d04965ccf38_Dometic_-_logo.png';
import SponsorAPC from '../assets/images/sponsors/68c83cabb083bfab4981019a_APC-.png';
import SponsorPMHansen from '../assets/images/sponsors/68c8b215f5f00da141413c53_PMHansen.jpg';
import SponsorMagicBox from '../assets/images/sponsors/68c8b2727d0f64f27957b690_magicBox-p-2000.png';
import SponsorTycorp from '../assets/images/sponsors/68c8b316b083bfab49a2d156_e0dcd8ac2559846d97f96a4eeddd3ef1_tycorp.png';
import SponsorDragonPlate from '../assets/images/sponsors/68c8b36ac567e172d160c585_20e8cfa6b92f38c0fe8a4de9e896ccb2_dragonplate-vertical-light-modified.png';
import SponsorTMotor from '../assets/images/sponsors/68c8b4a2834d882b753fc9c5_807edda0b95c0f78da74dcdb1dec3d77_tmotor.png';
import SponsorSAEBC from '../assets/images/sponsors/68c8b52c25a5c7faca8662fb_SAEBC.png';
import SponsorIGEN from '../assets/images/sponsors/68c8b5b8f6b5b4c943ebc538_IGEN.png';
import SponsorRenegade from '../assets/images/sponsors/68c8b68fd1bfb5aed9c0751e_Renegade.png';
import SponsorAnsys from '../assets/images/sponsors/ansys.png';

export interface SponsorLogo {
  src: string;
  alt: string;
  url?: string;
  isJpg?: boolean;
}

export const SPONSOR_LOGOS: SponsorLogo[] = [
  { src: SponsorMECH, alt: 'UBC Mechanical Engineering', url: 'https://mech.ubc.ca/' },
  { src: SponsorSolidWorks, alt: 'SolidWorks', url: 'https://www.solidworks.com/' },
  { src: SponsorUBCAPSC, alt: 'UBC Applied Science', url: 'https://apsc.ubc.ca/' },
  { src: SponsorDometic, alt: 'Dometic', url: 'https://www.dometic.com/' },
  { src: SponsorAPC, alt: 'APC Propellers', url: 'https://www.apcprop.com/' },
  { src: SponsorPMHansen, alt: 'P.M. Hansen Ltd.', url: 'https://pmhansen.esamco.com/', isJpg: true },
  { src: SponsorMagicBox, alt: 'MagicBox Hobbies', url: 'https://www.magicboxhobbies.net/' },
  { src: SponsorTycorp, alt: 'Tycorp', url: 'https://tycrop.com/' },
  { src: SponsorDragonPlate, alt: 'DragonPlate', url: 'https://dragonplate.com/' },
  { src: SponsorTMotor, alt: 'T-Motor', url: 'https://en.tmotor.com/' },
  { src: SponsorSAEBC, alt: 'SAE British Columbia', url: 'https://www.saebritishcolumbia.org/' },
  { src: SponsorIGEN, alt: 'UBC Integrated Engineering', url: 'https://www.integratedengineers.ca/' },
  { src: SponsorRenegade, alt: 'Renegade Flyers', url: 'https://www.renegadeflyers.club/' },
  { src: SponsorAnsys, alt: 'Ansys', url: 'https://www.ansys.com/' },
];
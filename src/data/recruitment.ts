/* ══════════════════════════════════════════════════════════════════════════
   RECRUITMENT CONFIG — update this block at the start of every cycle.
   Shared between the Recruitment page, Home page CTA, Footer, and Contact.
   ══════════════════════════════════════════════════════════════════════════ */

export type Track = 'technical' | 'marketing';

export interface TrackConfig {
  /** Label on the Technical / Marketing toggle. */
  label: string;
  /** Flip to false between cycles to switch this track back to "applications closed". */
  open: boolean;
  /** While closed, show the upcoming open date/time instead of "next cycle". */
  showOpenDateTime: boolean;
  openDate: string;
  openTime: string;
  /** The application form for the current cycle. */
  formUrl: string;
  /** Shown in the hero and closing CTA while applications are open. */
  deadline: string;
  deadlineTime: string;
}

export const TRACKS: Record<Track, TrackConfig> = {
  technical: {
    label: 'Technical',
    open: false,
    showOpenDateTime: false,
    openDate: 'August 26',
    openTime: '8:00 PM PDT',
    formUrl: 'https://forms.gle/-',
    deadline: 'September 14',
    deadlineTime: '11:59 PM PDT',
  },
  marketing: {
    label: 'Marketing',
    open: false,
    showOpenDateTime: false,
    openDate: 'September 12',
    openTime: '3:00 PM PDT',
    formUrl: 'https://forms.gle/-',
    deadline: 'September 23',
    deadlineTime: '11:59 PM PDT',
  },
};

export const TRACK_ORDER: Track[] = ['technical', 'marketing'];

export const IS_RECRUITMENT_OPEN = TRACK_ORDER.some((key) => TRACKS[key].open);

export const ALL_CLOSED = TRACK_ORDER.every(
  (key) => !TRACKS[key].open && !TRACKS[key].showOpenDateTime
);

/** Shown in the hero while applications are closed. */
export const NEXT_CYCLE = 'August 2027';

export const DISCORD_URL = 'https://discord.com/invite/tW7RZ6atTS';
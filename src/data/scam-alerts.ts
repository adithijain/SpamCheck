import type { Href } from 'expo-router';

export type ScamAlert = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  date: string;
  summary: string;
  caution: string;
  sourceName: string;
  sourceUrl: Href & string;
};

export const scamAlerts: ScamAlert[] = [
  {
    id: 'ic3-recovery-impostors',
    title: 'FBI warns of scammers impersonating the IC3',
    shortTitle: 'Fake fund-recovery offers',
    category: 'IMPERSONATION',
    date: 'July 20, 2026',
    summary:
      'The FBI says impostors target people who have already lost money, promising to recover funds. They may use fake social profiles, spoofed sites, or AI-made videos to collect more information.',
    caution:
      'IC3 does not contact people on social media or recover money for a fee. Type ic3.gov yourself and never pay a stranger who promises to get your money back.',
    sourceName: 'FBI Internet Crime Complaint Center (IC3)',
    sourceUrl: 'https://www.ic3.gov/PSA/2026/PSA260720',
  },
  {
    id: 'government-impersonation',
    title: 'Scammers impersonating law enforcement and government officials',
    shortTitle: 'Fake officials demand payment',
    category: 'GOVERNMENT IMPOSTORS',
    date: 'September 17, 2026',
    summary:
      'The FBI reported nearly 61,000 complaints and more than $1.6 billion in losses from these schemes between January 2025 and July 2026. Scammers may threaten arrest and demand crypto, gift cards, or wire transfers.',
    caution:
      'Real officials will not demand payment by text or phone. Hang up, then contact the agency using a number from its official website—not one supplied by the caller.',
    sourceName: 'FBI Internet Crime Complaint Center (IC3)',
    sourceUrl: 'https://www.ic3.gov/PSA/2026/PSA260917',
  },
  {
    id: 'crypto-investment-pitch',
    title: 'Investment fraud scheme involving cryptocurrency',
    shortTitle: 'The “prove your funds” pitch',
    category: 'INVESTMENT FRAUD',
    date: 'December 1, 2026',
    summary:
      'The FBI warned about unsolicited investor pitches to technology startups. After building trust over time, criminals may ask founders to reveal private keys, transfer crypto, or connect a wallet to a malicious site.',
    caution:
      'Never share a wallet recovery phrase or private key, and never send crypto to prove you can receive an investment. Independently verify the investor and firm.',
    sourceName: 'FBI Internet Crime Complaint Center (IC3)',
    sourceUrl: 'https://www.ic3.gov/PSA/2026/PSA261201',
  },
];

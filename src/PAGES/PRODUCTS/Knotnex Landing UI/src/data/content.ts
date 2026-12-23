export type ModalIntent = 'join' | 'login' | 'organisation' | null;

export interface NavLinkItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About Us', href: '#about' },
  { label: 'Features', href: '#features' },
  {
    label: 'Opportunities',
    href: '#opportunities',
    children: [
      {
        label: 'Events',
        href: '#opportunities',
        description: 'Discover inclusive events and be part of meaningful experiences.',
      },
      {
        label: 'Careers',
        href: '#opportunities',
        description: 'Explore career opportunities that recognise your potential.',
      },
      {
        label: 'Government Schemes',
        href: '#opportunities',
        description: 'Find useful schemes, benefits, and resources in one place.',
      },
    ],
  },
  { label: 'Organisations', href: '#organisations' },
];

export const HERO_CONTENT = {
  eyebrow: 'AN INCLUSIVE COMMUNITY FOR EVERY ABILITY',
  headlinePrefix: 'Your Ability. Your Voice.',
  headlineAccent: 'Your Opportunities.',
  description:
    'A space to connect with people, showcase your talents, discover opportunities, and be part of an inclusive community.',
  primaryCta: 'Join the Community',
  secondaryCta: 'Explore KnotNex',
  stripItems: ['Community Feed', 'Talent Profiles', 'Inclusive Events', 'Career Roles', 'Schemes'],
};

export const ABOUT_CONTENT = {
  eyebrow: 'About KnotNex',
  headlineLead: 'More Than a Platform.',
  headlineAccent: 'A Place to Belong.',
  description:
    'KnotNex brings individuals, families, organisations, and communities together to create meaningful connections and equal opportunities.',
  cards: [
    {
      title: 'Building Connections',
      description: 'Bringing individuals, families, and supportive communities closer together.',
      ctaLabel: 'Join the Community',
      insertLabel: 'Image Insert Area — Building Connections',
    },
    {
      title: 'Celebrating Talents',
      description: 'Giving visibility to creative voices, skills, and everyday achievements.',
      ctaLabel: 'Explore KnotNex',
      insertLabel: 'Image Insert Area — Celebrating Talents',
    },
  ],
};

export const WHAT_YOU_CAN_DO_CONTENT = {
  eyebrow: 'What You Can Do',
  headlineLead: 'Everything You Need to',
  headlineAccent: 'Connect and Grow.',
  description:
    'Discover new ways to express yourself, build connections, and explore possibilities.',
  ctaLabel: 'Join KnotNex',
  features: [
    {
      id: 'connect',
      title: 'Connect',
      summary: 'Build meaningful connections with people and communities.',
    },
    {
      id: 'share',
      title: 'Share',
      summary: 'Showcase your talents, stories, and experiences.',
    },
    {
      id: 'discover',
      title: 'Discover',
      summary: 'Find people, organisations, and inspiring initiatives.',
    },
    {
      id: 'participate',
      title: 'Participate',
      summary: 'Take part in events and opportunities that matter.',
    },
  ],
};

export const OPPORTUNITIES_CONTENT = {
  eyebrow: 'Explore Opportunities',
  headlineLead: 'Opportunities Should Be',
  headlineAccent: "Within Everyone's Reach.",
  description: 'Discover opportunities that help you learn, participate, and move forward.',
  ctaLabel: 'Explore Opportunities',
  rows: [
    {
      id: 'events',
      tag: 'Events',
      title: 'Events',
      description: 'Discover inclusive events and be part of meaningful experiences.',
      bullets: [
        'Explore workshops, showcases, and accessible gatherings',
        'View clear event details and venue notes',
        'Simple registration steps in one place',
      ],
      insertLabel: 'Image Insert Area — Events',
      darkBand: false,
      externalNote: null,
    },
    {
      id: 'careers',
      tag: 'Careers',
      title: 'Careers',
      description: 'Explore career opportunities that recognise your potential.',
      bullets: [
        'Discover roles shared by inclusive employers',
        'Read transparent role details before applying',
        'Direct application pathways built for clarity',
      ],
      insertLabel: 'Image Insert Area — Careers',
      darkBand: true,
      externalNote: null,
    },
    {
      id: 'schemes',
      tag: 'Government Schemes',
      title: 'Government Schemes',
      description: 'Find useful schemes, benefits, and resources in one place.',
      bullets: [
        'Review plain-language eligibility summaries',
        'Understand required documents at a glance',
        'Direct links to official application portals',
      ],
      insertLabel: 'Image Insert Area — Government Schemes',
      darkBand: false,
      externalNote: 'Applications open on the relevant official portal outside KnotNex.',
    },
  ],
};

export const COMMUNITY_CONTENT = {
  eyebrow: 'Community Impact',
  headlineLead: 'Every Story Deserves',
  headlineAccent: 'to Be Seen.',
  description:
    'Celebrate talents, share inspiring stories, and discover the impact of a community built on inclusion.',
  ctaLabel: 'Discover Our Community',
  highlights: [
    {
      tag: 'Inspiring Stories',
      title: 'Inspiring Stories',
      description:
        'Authentic voices and lived journeys from community members, families, and allies.',
      insertLabel: 'Image Insert Area — Inspiring Stories',
    },
    {
      tag: 'Talent Showcase',
      title: 'Talent Showcase',
      description:
        'A dedicated space for creators, builders, artists, and professionals to share their craft.',
      insertLabel: 'Image Insert Area — Talent Showcase',
    },
    {
      tag: 'Community Initiatives',
      title: 'Community Initiatives',
      description:
        'Grassroots gatherings, workshops, and collaborative programmes led by local partners.',
      insertLabel: 'Image Insert Area — Community Initiatives',
    },
  ],
};

export const ORGANISATIONS_CONTENT = {
  eyebrow: 'For Organisations',
  headlineLead: 'Be the Connection That',
  headlineAccent: 'Creates Change.',
  description:
    'Connect with communities, share initiatives, host events, and create opportunities for people to thrive.',
  ctaLabel: 'Join as an Organisation',
  insertLabel: 'Image Insert Area — Organisation Portal',
  steps: [
    {
      step: '01',
      title: 'Build Your Presence',
      detail: 'Create a dedicated organisation profile for NGOs, special schools, and partners.',
    },
    {
      step: '02',
      title: 'Engage with Communities',
      detail: 'Share updates, stories, and initiatives directly with people who benefit most.',
    },
    {
      step: '03',
      title: 'Create Opportunities',
      detail: 'Host inclusive events, publish career roles, and share helpful resources.',
    },
  ],
  banner: {
    eyebrow: 'Partner Ecosystem',
    title: 'Bring your initiatives closer to the people they support.',
    description:
      'Publish verified opportunities, manage inclusive events, and connect directly with community members.',
    insertLabel: 'Image Insert Area — Partner Spotlight',
  },
};

export const FAQ_CONTENT = {
  eyebrow: 'Common Questions',
  headlineLead: 'Common',
  headlineAccent: 'questions',
  description: 'Clear answers about who KnotNex serves and how the platform works.',
  ctaLabel: 'Join KnotNex',
  items: [
    {
      question: 'Who is KnotNex designed for?',
      answer:
        'KnotNex is built for specially-abled individuals, caretakers and families, NGOs, special schools, service providers, and CSR or impact partners.',
    },
    {
      question: 'Is KnotNex only a social media app or job portal?',
      answer:
        'No. KnotNex brings social connection, talent expression, events, career opportunities, and government scheme discovery together in one inclusive ecosystem.',
    },
    {
      question: 'How do government scheme applications work?',
      answer:
        'KnotNex helps you discover relevant schemes and understand eligibility details, then directs you to the official third-party government portal where applications are completed.',
    },
    {
      question: 'How can NGOs, schools, and organisations participate?',
      answer:
        'Organisations can create a presence, share initiatives, host inclusive events, publish career opportunities, and connect directly with community members.',
    },
  ],
};

export const FINAL_CTA_CONTENT = {
  eyebrow: 'Join the Ecosystem',
  headlineLead: 'Your Next Opportunity',
  headlineAccent: 'Starts Here.',
  description:
    'Connect with a community that celebrates your abilities and opens doors to new possibilities.',
  primaryCta: 'Join KnotNex',
  secondaryCta: 'Join as an Organisation',
};

export const FOOTER_CONTENT = {
  brandStatement: 'Connecting People. Celebrating Abilities. Creating Opportunities.',
  groups: [
    {
      heading: 'Quick Links',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Features', href: '#features' },
        { label: 'Opportunities', href: '#opportunities' },
        { label: 'For Organisations', href: '#organisations' },
      ],
    },
    {
      heading: 'Explore',
      links: [
        { label: 'Events', href: '#opportunities' },
        { label: 'Careers', href: '#opportunities' },
        { label: 'Government Schemes', href: '#opportunities' },
      ],
    },
    {
      heading: 'Support',
      links: [
        { label: 'Contact Us', href: '#contact' },
        { label: 'Help & Support', href: '#contact' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#legal-info' },
        { label: 'Terms & Conditions', href: '#legal-info' },
      ],
    },
  ],
  copyright: '© 2026 KnotNex. All rights reserved.',
};

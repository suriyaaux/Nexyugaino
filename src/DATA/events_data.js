import { ASSETS } from './assets';

const CARNIVAL_DETAILS = [
  {
    title: 'Inclusive Innovation Fest',
    description:
      'A pan-India collegiate challenge empowering students to build creative, tech-driven solutions to real-world accessibility needs.',
  },
  {
    title: 'Talent Utsav',
    description:
      'A vibrant stage showcasing specially-abled artists, performers, and creators, celebrating their unique abilities and creative skills.',
  },
  {
    title: 'Short Film Contest',
    description:
      'A nationwide contest for filmmakers and storytellers, using visual stories to spark empathy and inclusivity across all age groups.',
  },
];

export const CARNIVAL_GALLERY = ASSETS.events.carnivalGallery.map((src, idx) => ({
  id: `carnival-${idx + 1}`,
  src,
  alt: CARNIVAL_DETAILS[idx]?.title || `Vyuga Ability Carnival moment ${idx + 1}`,
  title: CARNIVAL_DETAILS[idx]?.title || '',
  description: CARNIVAL_DETAILS[idx]?.description || '',
}));

export const VYUGA_STATS = [
  { value: '80%', label: 'Differently-abled\nparticipants' },
  { value: '500+', label: 'People united\nat Vyuga' },
  { value: '45+', label: 'Innovation teams\nparticipated' },
  { value: '8', label: 'Real-world challenges\naddressed' },
];

export const SPONSORS = ASSETS.events.sponsors.map((src, idx) => ({
  id: `sponsor-${idx + 1}`,
  src,
  alt: `Sponsor ${idx + 1}`,
}));

export const VITHARA_FEATURES = [
  {
    id: 'tactile',
    title: 'Tactile Learning',
    description: 'Explore concepts through touch.',
  },
  {
    id: 'braille',
    title: 'Braille Support',
    description: 'Accessible learning through Braille.',
  },
  {
    id: 'audio',
    title: 'Audio Guidance',
    description: 'Connect learning with sound.',
  },
  {
    id: 'independent',
    title: 'Independent Learning',
    description: 'Encourage self-paced exploration.',
  },
];

export const IMPACT_PILLARS = [
  {
    id: 'inclusion',
    title: 'Inclusion',
    description:
      'Bringing diverse individuals together to celebrate abilities, showcase talents, and encourage equal opportunities.',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description:
      'Showcasing creative ideas and student-built solutions addressing accessibility through technology and collaboration.',
  },
  {
    id: 'independent-education',
    title: 'Independent Education',
    description:
      "Introducing Vithara's tactile Braille and audio-supported learning experience for visually impaired children.",
  },
];

export const GLIMPSE_PHOTOS = ASSETS.events.glimpse.map((src, idx) => ({
  id: `glimpse-${idx + 1}`,
  src,
  alt: `A glimpse of Vyuga ${idx + 1}`,
}));

export const CAREERS_DEPARTMENTS = [
  {
    id: 'development',
    name: 'Development',
    roleLabel: '3 Roles',
    summary: 'Build accessible web apps, embedded firmware, and audio engines.',
    roles: [
      {
        id: 'frontend-react',
        title: 'Frontend Engineer (React)',
        type: 'Full-time · Hybrid',
        location: 'Tiruchengode / Remote',
        summary:
          'Craft fast, keyboard- and screen-reader-friendly interfaces for KnotKnex and Nexyuga web platforms.',
        skills: ['React', 'Accessibility (WCAG)', 'CSS'],
      },
      {
        id: 'embedded-firmware',
        title: 'Embedded Firmware Engineer',
        type: 'Full-time · On-site',
        location: 'Tiruchengode',
        summary:
          'Develop low-power, reliable firmware powering Vithara tactile Braille and synchronized audio devices.',
        skills: ['C / C++', 'ESP32 / MCU', 'Audio I/O'],
      },
      {
        id: 'audio-systems',
        title: 'Audio & Assistive Systems Engineer',
        type: 'Full-time · Hybrid',
        location: 'Tiruchengode / Remote',
        summary:
          'Design responsive voice guidance and multilingual audio pipelines tailored for visually impaired learners.',
        skills: ['TTS / Audio', 'Python', 'Embedded'],
      },
    ],
  },
  {
    id: 'design',
    name: 'Design',
    roleLabel: '1 Role',
    summary: 'Shape inclusive, dignity-first product and tactile experiences.',
    roles: [
      {
        id: 'product-designer',
        title: 'Product & Accessibility Designer',
        type: 'Full-time · Hybrid',
        location: 'Tiruchengode / Remote',
        summary:
          'Lead user research with learners, families, and educators to design intuitive digital and physical products.',
        skills: ['Figma', 'Inclusive UX', 'User Research'],
      },
    ],
  },
  {
    id: 'hardware',
    name: 'Hardware',
    roleLabel: '1 Role',
    summary: 'Engineer durable, affordable tactile learning hardware.',
    roles: [
      {
        id: 'mechatronics-engineer',
        title: 'Mechatronics & Tactile Hardware Engineer',
        type: 'Full-time · On-site',
        location: 'Tiruchengode',
        summary:
          'Prototype, test, and refine tactile mechanisms and enclosures built for everyday classroom resilience.',
        skills: ['CAD', 'Prototyping', 'Mechatronics'],
      },
    ],
  },
  {
    id: 'project-management',
    name: 'Project Management',
    roleLabel: '1 Role',
    summary: 'Coordinate schools, partners, and real-world pilots.',
    roles: [
      {
        id: 'program-coordinator',
        title: 'Program & Impact Coordinator',
        type: 'Full-time · Hybrid',
        location: 'Tiruchengode',
        summary:
          'Coordinate school rollouts, Vyuga community programs, and educator feedback loops across India.',
        skills: ['Operations', 'Stakeholder Ops', 'Impact Tracking'],
      },
    ],
  },
  {
    id: 'operations',
    name: 'Operations',
    roleLabel: '1 Role',
    summary: 'Scale sourcing, assembly, and partner delivery smoothly.',
    roles: [
      {
        id: 'supply-chain-associate',
        title: 'Supply Chain & Operations Associate',
        type: 'Full-time · On-site',
        location: 'Tiruchengode',
        summary:
          'Manage component sourcing, vendor coordination, and quality checks to keep assistive products affordable.',
        skills: ['Procurement', 'QA', 'Logistics'],
      },
    ],
  },
];

export const CAREERS_TOTAL_ROLES = CAREERS_DEPARTMENTS.reduce(
  (sum, dept) => sum + dept.roles.length,
  0
);

export const WHY_JOIN_PILLARS = [
  {
    id: 'impact',
    title: 'Real-World Impact',
    description:
      'Every sprint directly shapes tools that help specially-abled learners read, connect, and grow independently.',
  },
  {
    id: 'cocreate',
    title: 'Co-Created With Users',
    description:
      'Work directly with schools, families, and educators—validating ideas in real classrooms instead of guesswork.',
  },
  {
    id: 'ownership',
    title: 'High Ownership & Growth',
    description:
      'Join a tight-knit team where interns and engineers ship meaningful work early and shape product direction.',
  },
  {
    id: 'flexibility',
    title: 'Supportive Culture',
    description:
      'Hybrid-friendly workflows, clear goals, and an empathetic environment built around focus and well-being.',
  },
];

export const CAREERS_TRUST_POINTS = [
  'Recognised among Top 12 Assistive Tech Innovations globally',
  'Backed by IIT Madras Research Park, StartupTN & UNDP India',
  '500+ community members united through Vyuga Ability Carnival',
];

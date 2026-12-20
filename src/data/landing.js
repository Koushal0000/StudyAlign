/**
 * Structured editorial content for the StudyAlign landing page.
 * All statements reflect genuine planned platform capabilities without
 * fabricated statistics, rankings, testimonials, or partnerships.
 */

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Courses', to: '/courses' },
  { label: 'Compare', to: '/compare' },
  { label: 'Destinations', to: '/destinations' },
];

export const JOURNEY_STEPS = [
  {
    number: '01',
    iconKey: 'profile',
    title: 'Tell us about yourself.',
    description:
      'Enter your academic background, preferred study level, target regions, and realistic budget — no account needed.',
    detail: 'Background, goals & budget',
  },
  {
    number: '02',
    iconKey: 'discover',
    title: 'Discover courses that fit.',
    description:
      'View a focused shortlist of international programs aligned with what you want to study and spend.',
    detail: 'Filtered by profile fit',
  },
  {
    number: '03',
    iconKey: 'compare',
    title: 'Compare and decide clearly.',
    description:
      'Review tuition basis, duration, intake, and course focus side by side before taking your next step.',
    detail: 'Clear trade-off summary',
  },
];

export const PLATFORM_PILLARS = [
  {
    id: 'profile-discovery',
    index: 'I',
    title: 'Profile-based course discovery',
    description:
      'Start from your academic preparation, subject focus, and preferred countries instead of scrolling endlessly through unranked catalogues.',
  },
  {
    id: 'transparent-tuition',
    index: 'II',
    title: 'Transparent tuition information',
    description:
      'Every fee is presented in USD alongside its exact billing basis — annual or full course — so two programs can never be misread at a glance.',
  },
  {
    id: 'side-by-side-comparison',
    index: 'III',
    title: 'Side-by-side course comparison',
    description:
      'Review duration, intake windows, delivery style, and tuition together in one clean comparison view designed for thoughtful trade-offs.',
  },
  {
    id: 'simplified-decisions',
    index: 'IV',
    title: 'Simplified academic decision-making',
    description:
      'A restrained editorial interface built to reduce overwhelm, keep your shortlist organised, and prepare you for structured counselling conversations.',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Explore Courses', to: '/courses' },
      { label: 'Compare Courses', to: '/compare' },
    ],
  },
  {
    heading: 'Destinations',
    links: [
      { label: 'United Kingdom', to: '/destinations#united-kingdom' },
      { label: 'United States', to: '/destinations#united-states' },
      { label: 'Canada', to: '/destinations#canada' },
      { label: 'Australia', to: '/destinations#australia' },
    ],
  },
  {
    heading: 'Guidance',
    links: [
      { label: 'Find My Fit', to: '/courses?mode=evaluate' },
      { label: 'Destination Guide', to: '/destinations' },
      { label: 'Mock Counselling', to: '/counselling' },
    ],
  },
];

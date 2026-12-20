import destinationUk from '../assets/destination-uk.jpg';
import destinationUs from '../assets/destination-us.jpg';
import destinationCa from '../assets/destination-ca.jpg';
import destinationAu from '../assets/destination-au.jpg';

/**
 * Study destination overview entries used on the landing page
 * and reserved for expansion on the Destination Guide route.
 */
export const DESTINATIONS = [
  {
    id: 'united-kingdom',
    name: 'United Kingdom',
    shortLabel: 'UK',
    tagline: 'Focused postgraduate timelines & historic academic cities',
    description:
      'Known for intensive one-year master’s programs, strong research traditions, and compact historic campuses across England, Scotland, and Wales.',
    typicalFormat: 'Typically 1-yr Master’s · 3-yr Bachelor’s',
    image: destinationUk,
    imageAlt:
      'Sunlit historic British university college quadrangle framed by limestone Gothic arches and a quiet manicured lawn.',
  },
  {
    id: 'united-states',
    name: 'United States',
    shortLabel: 'US',
    tagline: 'Flexible curricula & interdisciplinary breadth',
    description:
      'Offers broad academic choice, research-intensive graduate faculties, and modular degree structures that let students tailor electives across fields.',
    typicalFormat: 'Typically 2-yr Master’s · 4-yr Bachelor’s',
    image: destinationUs,
    imageAlt:
      'Classic American collegiate brick library with limestone columns and wide stone steps bathed in warm afternoon light.',
  },
  {
    id: 'canada',
    name: 'Canada',
    shortLabel: 'CA',
    tagline: 'Balanced living costs & practical co-op tracks',
    description:
      'Combines contemporary teaching campuses, integrated work-study terms, and relatively transparent public university tuition structures.',
    typicalFormat: 'Typically 1–2-yr Master’s · 4-yr Bachelor’s',
    image: destinationCa,
    imageAlt:
      'Contemporary Canadian university building crafted from warm timber, stone, and tall glass surrounded by evergreens.',
  },
  {
    id: 'australia',
    name: 'Australia',
    shortLabel: 'AU',
    tagline: 'Industry-aligned degrees & bright coastal campuses',
    description:
      'Recognised for modern sandstone and glass campuses, dual-semester flexibility, and strong emphasis on applied professional projects.',
    typicalFormat: 'Typically 1.5–2-yr Master’s · 3-yr Bachelor’s',
    image: destinationAu,
    imageAlt:
      'Sunlit Australian university courtyard pairing pale sandstone colonnades with a glass pavilion and eucalyptus trees.',
  },
];

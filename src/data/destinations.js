import destinationUk from '../assets/destination-uk.jpg';
import destinationUs from '../assets/destination-us.jpg';
import destinationCa from '../assets/destination-ca.jpg';
import destinationAu from '../assets/destination-au.jpg';

/**
 * Study destination overview entries used on the landing page
 * and expanded for the Destination Guide route.
 * Degree structures are indicative summaries referencing official public portals.
 * All StudyAlign course records and institutions remain fictional.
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
    intro:
      'UK higher education emphasizes early subject specialization and clearly paced academic years, making it well suited to students who already know their intended discipline.',
    undergraduate:
      'Typically 3 years in England, Wales, and Northern Ireland (4 years in Scotland), focused directly on the chosen subject.',
    postgraduate:
      'Taught master’s degrees are typically 12 months full-time; research degrees and doctoral programs generally span 3 to 4 years.',
    academicEnvironment:
      'A blend of lectures, small-group seminars or tutorials, and independent reading culminating in dissertations or capstone projects.',
    typicalIntakes: 'Primary intake in September/October, with select programs offering January starts.',
    explorationTip:
      'Compare one-year full-course UK fees against two-year annual fees elsewhere using StudyAlign’s normalized total.',
    source: {
      label: 'Study UK (British Council)',
      url: 'https://study-uk.britishcouncil.org/',
    },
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
    intro:
      'The U.S. system is built around modular credit hours and academic flexibility, allowing students to combine core specialization with interdisciplinary electives.',
    undergraduate:
      'Typically 4 years, combining general education coursework across disciplines with a declared major (and optional minor).',
    postgraduate:
      'Master’s programs typically take 1 to 2 years depending on coursework or thesis tracks; doctoral programs generally span 4 to 6 years.',
    academicEnvironment:
      'Continuous assessment across assignments, lab work, studio critiques, and class participation alongside campus research centres.',
    typicalIntakes: 'Primary Fall intake in August/September, with smaller Spring cohorts in January.',
    explorationTip:
      'Check whether U.S. sample courses quote annual tuition — multiply by total years to compare total commitment accurately.',
    source: {
      label: 'EducationUSA (U.S. Department of State)',
      url: 'https://educationusa.state.gov/',
    },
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
    intro:
      'Canadian higher education blends academic depth with practical learning opportunities such as lab courses and structured co-op terms. Degree governance is organized provincially.',
    undergraduate:
      'Typically 3 to 4 years depending on province and degree type; 4-year honours programs often include research or co-op options.',
    postgraduate:
      'Master’s degrees generally run 1 to 2 years (occasionally up to 3 for research tracks), followed by doctoral study of 3 to 5 years.',
    academicEnvironment:
      'Collaborative cohort teaching, applied projects, and faculty-supervised research across modern, well-equipped campuses.',
    typicalIntakes: 'Main Fall intake in September, plus select Winter (January) entries.',
    explorationTip:
      'Review program length in months carefully — some Canadian degrees run 16 months rather than exact full-year multiples.',
    source: {
      label: 'EduCanada (Government of Canada)',
      url: 'https://www.educanada.ca/',
    },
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
    intro:
      'Qualifications across Australia follow the national Australian Qualifications Framework (AQF), providing consistent structure across universities and applied institutes.',
    undergraduate:
      'Standard bachelor’s degrees are typically 3 years, extending to 4 years for optional Honours years or professional engineering tracks.',
    postgraduate:
      'Coursework and research master’s degrees typically run 1.5 to 2 years; doctoral programs generally take 3 to 4 years.',
    academicEnvironment:
      'Strong emphasis on studio practice, fieldwork, industry-framed briefs, and flexible dual-semester academic calendars.',
    typicalIntakes: 'Semester 1 begins around February/March, with Semester 2 starting in July.',
    explorationTip:
      'Two illustrative Australian programs in our sample catalogue list tuition as pending — use StudyAlign to keep unknown fees distinct.',
    source: {
      label: 'Study Australia (Australian Government)',
      url: 'https://www.studyaustralia.gov.au/',
    },
    image: destinationAu,
    imageAlt:
      'Sunlit Australian university courtyard pairing pale sandstone colonnades with a glass pavilion and eucalyptus trees.',
  },
];

export const DESTINATION_REFERENCES = DESTINATIONS.map((d) => ({
  country: d.name,
  label: d.source.label,
  url: d.source.url,
}));

export const CONTACT_INFO = {
  phone: '9000030908',
  phoneDisplay: '+91 90000 30908',
  whatsappNumber: '919000030908',
  addressShort: 'Imperial Prestige, Leelanagar, Ameerpet',
  addressFull:
    'Flat 206, 2nd Floor, A-Block, Imperial Prestige, Leelanagar, Ameerpet, 7-1-25, Hyderabad',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Imperial+Prestige+Leelanagar+Ameerpet+Hyderabad',
  copyrightOwner: 'Syed Aaqib Jaffer',
  copyrightStartYear: 2026,
};

/**
 * Returns a dynamically updated copyright year string (e.g., "2026" or "2026–2027").
 * Automatically updates every calendar year without manual edits.
 */
export function getDynamicCopyrightYear(startYear = CONTACT_INFO.copyrightStartYear): string {
  const currentYear = new Date().getFullYear();
  return currentYear > startYear ? `${startYear}–${currentYear}` : `${startYear}`;
}

export const BOARDS = [
  { label: 'CBSE', sub: 'All Subjects' },
  { label: 'ICSE', sub: 'Complete Support' },
  { label: 'SSC / State Board', sub: 'Telangana & AP' },
  { label: 'All Boards & Syllabus', sub: 'LKG to 9th' },
];

export type AccentTone = 'leaf' | 'sky' | 'royal' | 'berry' | 'tangerine' | 'gold' | 'navy';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  accent: AccentTone;
  tag: 'Feature' | 'Innovative Edge';
  iconName:
    | 'pen'
    | 'books'
    | 'lightbulb'
    | 'target'
    | 'chart'
    | 'brain'
    | 'tablet'
    | 'trophy'
    | 'plant';
}

export const EDUVERSE_FEATURES: FeatureItem[] = [
  {
    id: 'handwriting',
    title: 'Improvement in Handwriting',
    description:
      'Neat and confident handwriting for better expression and strong first impressions.',
    accent: 'leaf',
    tag: 'Feature',
    iconName: 'pen',
  },
  {
    id: 'all-subjects',
    title: 'Focuses on All Subjects',
    description:
      'Mathematics, English, EVS, Science, Hindi and more — complete academic support.',
    accent: 'sky',
    tag: 'Feature',
    iconName: 'books',
  },
  {
    id: 'innovative-learning',
    title: 'Innovative Learning',
    description:
      'Concepts made easy with activity-based learning, mind maps, quizzes, and real-life examples.',
    accent: 'royal',
    tag: 'Feature',
    iconName: 'lightbulb',
  },
  {
    id: 'personalized',
    title: 'Personalized Attention',
    description:
      'One-on-one or small batch attention to understand every child’s unique learning pace.',
    accent: 'berry',
    tag: 'Feature',
    iconName: 'target',
  },
  {
    id: 'progress-tracking',
    title: 'Regular Assessment & Tracking',
    description:
      'Weekly tests, doubt solving, and progress reports to keep improvement on track.',
    accent: 'tangerine',
    tag: 'Feature',
    iconName: 'chart',
  },
  {
    id: 'concept-connect',
    title: 'Concept to Connect',
    description:
      'We connect topics to real-life situations so children understand better and remember longer.',
    accent: 'navy',
    tag: 'Innovative Edge',
    iconName: 'brain',
  },
  {
    id: 'digital-blend',
    title: 'Digital + Traditional Blend',
    description:
      'Smart learning with digital tools, educational videos, and worksheets alongside strong basics.',
    accent: 'sky',
    tag: 'Innovative Edge',
    iconName: 'tablet',
  },
  {
    id: 'learn-practice-excel',
    title: 'Learn. Practice. Excel.',
    description:
      'A unique 3-step method to build concepts, practice regularly, and achieve excellence.',
    accent: 'gold',
    tag: 'Innovative Edge',
    iconName: 'trophy',
  },
  {
    id: 'life-skills',
    title: 'Life Skills & Values',
    description:
      'We focus on time management, confidence, discipline, and values along with academics.',
    accent: 'leaf',
    tag: 'Innovative Edge',
    iconName: 'plant',
  },
];

export interface MethodStep {
  number: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
  accent: AccentTone;
  badge: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    number: '01',
    label: 'LEARN',
    headline: 'Strong concepts built with real-life curiosity',
    description:
      'Every lesson begins by connecting textbook ideas to everyday situations, using mind maps, storytelling, and early phonics foundations so children truly understand instead of memorizing.',
    highlights: [
      'Concept to Connect real-world examples',
      'Activity-based learning & mind maps',
      'Phonics & sound-letter foundations',
    ],
    accent: 'royal',
    badge: 'Foundation',
  },
  {
    number: '02',
    label: 'PRACTICE',
    headline: 'Smart digital tools paired with neat written basics',
    description:
      'Children reinforce understanding through educational videos, guided worksheets, neat handwriting drills, and structured weekly assessments with dedicated doubt-solving.',
    highlights: [
      'Digital + traditional blended worksheets',
      'Weekly tests & steady progress reports',
      'Dedicated handwriting improvement',
    ],
    accent: 'sky',
    badge: 'Consistency',
  },
  {
    number: '03',
    label: 'EXCEL',
    headline: 'Confident students, expressive readers, good values',
    description:
      'With personalized one-on-one or small batch mentoring, learners grow independent, disciplined, and proud of their grades while nurturing strong moral character.',
    highlights: [
      'Independent reading & critical thinking',
      'Time management & self-discipline',
      'Confidence, character & moral values',
    ],
    accent: 'gold',
    badge: 'Outcome',
  },
];

export interface PhoniverseStage {
  id: 'early' | 'fluency' | 'advanced';
  ages: string;
  title: string;
  summary: string;
  accent: AccentTone;
  skills: string[];
  milestone: string;
}

export const PHONIVERSE_STAGES: PhoniverseStage[] = [
  {
    id: 'early',
    ages: 'Ages 3–6',
    title: 'Early Phonics & Pre-Reading Skills',
    summary:
      'A joyful launchpad where young learners explore sounds, letters, and words through play and stories.',
    accent: 'leaf',
    skills: [
      'Letter sounds',
      'Vocabulary building',
      'Fun storytelling',
      'Interactive learning',
    ],
    milestone: 'Ready to decode words happily',
  },
  {
    id: 'fluency',
    ages: 'Ages 7–11',
    title: 'Reading Fluency & Comprehension',
    summary:
      'Building smooth, expressive readers who understand, analyze, and genuinely enjoy what they read.',
    accent: 'sky',
    skills: [
      'Confident reading',
      'Word recognition',
      'Reading strategies',
      'Comprehension development',
    ],
    milestone: 'Smooth, accurate, joyful reading',
  },
  {
    id: 'advanced',
    ages: 'Ages 12–16',
    title: 'Advanced Reading & Language Skills',
    summary:
      'Empowering teens with sharp critical reading, rich vocabulary, and self-reliant study habits.',
    accent: 'royal',
    skills: [
      'Critical reading',
      'Vocabulary enrichment',
      'Reading comprehension',
      'Independent learning skills',
    ],
    milestone: 'Self-reliant, expressive thinkers',
  },
];

export interface PhoniverseBenefit {
  title: string;
  description: string;
  accent: AccentTone;
  iconName: 'book' | 'ear' | 'bookOpen' | 'lightbulb' | 'gamepad' | 'trophy' | 'heart';
}

export const PHONIVERSE_BENEFITS: PhoniverseBenefit[] = [
  {
    title: 'Strong Foundation in Phonics & Reading',
    description: 'Build essential literacy skills from the very beginning.',
    accent: 'sky',
    iconName: 'book',
  },
  {
    title: 'Improves Sound & Word Recognition',
    description: 'Identify sounds, letters, and words with confidence and ease.',
    accent: 'leaf',
    iconName: 'ear',
  },
  {
    title: 'Develops Fluent Reading Skills',
    description: 'Encourage smooth, accurate, and expressive reading.',
    accent: 'berry',
    iconName: 'bookOpen',
  },
  {
    title: 'Enhances Reading Comprehension Skills',
    description: 'Understand, analyze, and genuinely enjoy every story and passage.',
    accent: 'sky',
    iconName: 'lightbulb',
  },
  {
    title: 'Interactive & Engaging Activities',
    description: 'Fun lessons, games, and activities that keep learners motivated.',
    accent: 'tangerine',
    iconName: 'gamepad',
  },
  {
    title: 'Boosts Confidence & Independent Learning',
    description: 'Empower children to become self-reliant, enthusiastic readers.',
    accent: 'leaf',
    iconName: 'trophy',
  },
  {
    title: 'Enriches Moral Values',
    description: 'Stories and activities promoting positive character and good values.',
    accent: 'berry',
    iconName: 'heart',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which grades and school boards does Eduverse Tuitions cover?',
    answer:
      'Eduverse Tuitions supports students from LKG to 9th standard across all boards and syllabi — including CBSE, ICSE, SSC / State Board, and more — covering Mathematics, English, EVS, Science, Hindi, and foundational subjects.',
  },
  {
    question: 'What age group can join Phoniverse?',
    answer:
      'Phoniverse is designed for children ages 3 to 16 across three progressive stages: Early Phonics & Pre-Reading (Ages 3–6), Reading Fluency & Comprehension (Ages 7–11), and Advanced Reading & Language Skills (Ages 12–16).',
  },
  {
    question: 'How do you track my child’s progress?',
    answer:
      'We run regular weekly assessments, dedicated doubt-solving sessions, and share clear progress updates so parents always know where their child is shining and what needs extra focus.',
  },
  {
    question: 'Are classes one-on-one or in batches?',
    answer:
      'We offer personalized one-on-one or small-batch attention tailored to each child’s learning pace, creating a safe, friendly, and encouraging environment.',
  },
  {
    question: 'Can my child join both Eduverse Tuitions and Phoniverse?',
    answer:
      'Yes! Many families combine academic coaching with phonics and reading development. You can select "Both Programs" in the Free Demo booking form below.',
  },
  {
    question: 'How do I book the Free Demo Class?',
    answer:
      'Fill in the short demo form below to send a pre-filled WhatsApp message directly to 9000030908, or call us anytime to schedule a convenient slot at our Leelanagar, Ameerpet location.',
  },
];

export const ACCENT_STYLES: Record<
  AccentTone,
  { bg: string; text: string; ring: string; dot: string; softBg: string }
> = {
  leaf: {
    bg: 'bg-[#3F8A2E]',
    text: 'text-[#2D6820]',
    ring: 'ring-[#3F8A2E]/20',
    dot: 'bg-[#3F8A2E]',
    softBg: 'bg-[#3F8A2E]/12',
  },
  sky: {
    bg: 'bg-[#2563B0]',
    text: 'text-[#1D4E8C]',
    ring: 'ring-[#2563B0]/20',
    dot: 'bg-[#2563B0]',
    softBg: 'bg-[#2563B0]/12',
  },
  royal: {
    bg: 'bg-[#4B3B8C]',
    text: 'text-[#3C2E73]',
    ring: 'ring-[#4B3B8C]/20',
    dot: 'bg-[#4B3B8C]',
    softBg: 'bg-[#4B3B8C]/12',
  },
  berry: {
    bg: 'bg-[#D9465B]',
    text: 'text-[#A82A3D]',
    ring: 'ring-[#D9465B]/20',
    dot: 'bg-[#D9465B]',
    softBg: 'bg-[#D9465B]/12',
  },
  tangerine: {
    bg: 'bg-[#E67A28]',
    text: 'text-[#9F4B0C]',
    ring: 'ring-[#E67A28]/20',
    dot: 'bg-[#E67A28]',
    softBg: 'bg-[#E67A28]/14',
  },
  gold: {
    bg: 'bg-[#F4C430]',
    text: 'text-[#1E2656]',
    ring: 'ring-[#F4C430]/40',
    dot: 'bg-[#F4C430]',
    softBg: 'bg-[#F4C430]/22',
  },
  navy: {
    bg: 'bg-[#1E2656]',
    text: 'text-[#1E2656]',
    ring: 'ring-[#1E2656]/20',
    dot: 'bg-[#1E2656]',
    softBg: 'bg-[#1E2656]/10',
  },
};

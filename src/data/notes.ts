export type Comment = {
  id: string
  author: string
  initials: string
  text: string
  createdAt: string
}

export type Note = {
  id: string
  title: string
  subject: string
  semester: number
  college: string
  course: string
  author: string
  initials: string
  upvotes: number
  upvoted: boolean
  fileType: 'PDF' | 'DOC' | 'SUMMARY'
  fileName: string
  description: string
  syllabus: string[]
  createdAt: string
  comments: Comment[]
}

export const colleges = [
  'National Law University, Delhi',
  'NLSIU Bengaluru',
  'NALSAR University of Law',
  'Jindal Global Law School',
  'Faculty of Law, Delhi University',
]

export const courses = ['B.A. LL.B.', 'B.B.A. LL.B.', 'LL.B.']

export const subjects = [
  'Constitutional Law',
  'Contract Law',
  'Company Law',
  'Labour Law',
  'Criminal Law',
  'Jurisprudence',
  'Family Law',
  'Property Law',
  'Legal Methods',
]

export const seedNotes: Note[] = [
  {
    id: 'note-1',
    title: 'The Constitution: Fundamental Rights, simplified',
    subject: 'Constitutional Law',
    semester: 3,
    college: 'NLSIU Bengaluru',
    course: 'B.A. LL.B.',
    author: 'Aarav Mehta',
    initials: 'AM',
    upvotes: 128,
    upvoted: false,
    fileType: 'PDF',
    fileName: 'fundamental-rights.pdf',
    description:
      'A clear, exam-ready guide to Articles 12–35, with landmark case summaries, comparison tables, and a quick revision framework for the week before finals.',
    syllabus: ['Articles 12–35', 'Basic structure', 'Landmark cases'],
    createdAt: '2025-03-16T10:00:00.000Z',
    comments: [
      {
        id: 'comment-1',
        author: 'Diya Kapoor',
        initials: 'DK',
        text: 'The case comparison table made Article 14 click for me. Thank you!',
        createdAt: '2025-03-17T10:00:00.000Z',
      },
      {
        id: 'comment-2',
        author: 'Kabir Shah',
        initials: 'KS',
        text: 'Is there a separate note on the reasonable classification test?',
        createdAt: '2025-03-18T10:00:00.000Z',
      },
    ],
  },
  {
    id: 'note-2',
    title: 'Contract Law I — cases & essentials',
    subject: 'Contract Law',
    semester: 2,
    college: 'National Law University, Delhi',
    course: 'B.A. LL.B.',
    author: 'Rhea Nair',
    initials: 'RN',
    upvotes: 96,
    upvoted: false,
    fileType: 'PDF',
    fileName: 'contract-law-cases.pdf',
    description:
      'Offer, acceptance, consideration, and capacity — distilled into crisp definitions, exam-style problem questions, and the leading cases you actually need to remember.',
    syllabus: ['Offer & acceptance', 'Consideration', 'Capacity'],
    createdAt: '2025-03-14T10:00:00.000Z',
    comments: [],
  },
  {
    id: 'note-3',
    title: 'Company Law: directors & fiduciary duties',
    subject: 'Company Law',
    semester: 6,
    college: 'Jindal Global Law School',
    course: 'B.B.A. LL.B.',
    author: 'Ishaan Rao',
    initials: 'IR',
    upvotes: 74,
    upvoted: false,
    fileType: 'DOC',
    fileName: 'company-law-directors.doc',
    description:
      'A practical walk-through of director duties under the Companies Act, 2013, including statutory provisions, recent case law, and a checklist for problem questions.',
    syllabus: ['Companies Act, 2013', 'Directors', 'Fiduciary duties'],
    createdAt: '2025-03-12T10:00:00.000Z',
    comments: [],
  },
  {
    id: 'note-4',
    title: 'Jurisprudence — schools of thought',
    subject: 'Jurisprudence',
    semester: 1,
    college: 'NALSAR University of Law',
    course: 'B.A. LL.B.',
    author: 'Sana Iyer',
    initials: 'SI',
    upvotes: 62,
    upvoted: false,
    fileType: 'SUMMARY',
    fileName: 'jurisprudence-schools.txt',
    description:
      'Natural law, positivism, realism, and sociological schools, mapped into one visual revision sheet with key thinkers and memorable examples.',
    syllabus: ['Natural law', 'Legal positivism', 'Legal realism'],
    createdAt: '2025-03-10T10:00:00.000Z',
    comments: [],
  },
  {
    id: 'note-5',
    title: 'Criminal Law II: offences against the body',
    subject: 'Criminal Law',
    semester: 4,
    college: 'Faculty of Law, Delhi University',
    course: 'LL.B.',
    author: 'Dev Malhotra',
    initials: 'DM',
    upvotes: 54,
    upvoted: false,
    fileType: 'PDF',
    fileName: 'offences-against-body.pdf',
    description:
      'An easy-to-navigate outline of the core offences, with statutory elements, case law, and side-by-side distinctions for fast exam revision.',
    syllabus: ['Homicide', 'General exceptions', 'Leading cases'],
    createdAt: '2025-03-08T10:00:00.000Z',
    comments: [],
  },
  {
    id: 'note-6',
    title: 'Labour Law: industrial disputes quick guide',
    subject: 'Labour Law',
    semester: 5,
    college: 'National Law University, Delhi',
    course: 'B.B.A. LL.B.',
    author: 'Nisha Verma',
    initials: 'NV',
    upvotes: 41,
    upvoted: false,
    fileType: 'DOC',
    fileName: 'industrial-disputes.doc',
    description:
      'Concise notes on the Industrial Disputes Act, key definitions, dispute resolution machinery, and the important decisions that tie the syllabus together.',
    syllabus: ['Industrial disputes', 'Conciliation', 'Adjudication'],
    createdAt: '2025-03-06T10:00:00.000Z',
    comments: [],
  },
]

import {
  HeartHandshake,
  ShieldCheck,
  Scale,
  Landmark,
  BookOpen,
  Users,
  Network,
  Gavel,
  Eye,
  Target,
  HandHeart,
  CalendarClock,
  Truck,
  PieChart,
  BadgeCheck,
  UserPlus,
  ClipboardList,
  Vote,
  GraduationCap,
  AlertTriangle,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

export const DRIVE_URL =
  "https://drive.google.com/file/d/1srOTugifS8_Q4xFYTL-YdgmoSynpsZ5G/view?usp=drivesdk";

export const NAV_LINKS = [
  { label: "The Blueprint", href: "#blueprint" },
  { label: "Welfare", href: "#welfare" },
  { label: "Governance", href: "#governance" },
  { label: "Voices", href: "#voices" },
  { label: "Membership", href: "#membership" },
  { label: "FAQ", href: "#faq" },
];

export const VALUES = [
  "Unity",
  "Compassion",
  "Accountability",
  "Integrity",
  "Transparency",
  "Inclusivity",
  "Dignity",
  "Servant Leadership",
  "Collective Progress",
];

export const MARQUEE_ITEMS = [
  "One Family",
  "One Mission",
  "One Destiny",
  "Together, We Shall Never Walk Alone",
  "Unity · Support · Legacy",
  "Adopted 24 May 2026",
];

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
}

export const STATS: Stat[] = [
  {
    value: 200,
    prefix: "KSh ",
    label: "Per bereavement case",
    note: "One small contribution from every member, per case.",
  },
  {
    value: 7,
    suffix: " days",
    label: "To stand together",
    note: "The window to contribute once a case is announced.",
  },
  {
    value: 95,
    suffix: "%",
    label: "Reaches the family",
    note: "Only 5% is ever deducted for administration.",
  },
  {
    value: 11,
    label: "Chartered objectives",
    note: "A complete framework for lifelong solidarity.",
  },
];

export interface Pillar {
  icon: LucideIcon;
  title: string;
  body: string;
  tag: string;
  span?: string;
}

export const PILLARS: Pillar[] = [
  {
    icon: HeartHandshake,
    title: "Structured Welfare",
    tag: "Article V",
    body: "Bereavement support governed by clear rules — who is covered, what is contributed, and exactly when support arrives. No ambiguity in your hardest hour.",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Leadership",
    tag: "Article VI",
    body: "A ten-member Executive Committee elected to serve, report quarterly, and answer to every Full Member.",
  },
  {
    icon: Landmark,
    title: "Accountable Governance",
    tag: "Article VIII",
    body: "Official bank and Paybill accounts, mandatory signatories, annual independent audits.",
  },
  {
    icon: Network,
    title: "Lifelong Solidarity",
    tag: "Article III",
    body: "Brotherhood and networking that outlast the classroom — a family you can call for decades.",
  },
  {
    icon: Users,
    title: "Inclusive by Design",
    tag: "Article IV",
    body: "Alumni, teachers and honorary friends each have a defined place, voice and path in the group.",
  },
  {
    icon: Scale,
    title: "Dignity & Due Process",
    tag: "Article IX",
    body: "Mediation before arbitration, warnings before sanctions, and an unconditional right of appeal.",
  },
];

export interface Article {
  id: string;
  number: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  clauses: { term: string; detail: string }[];
}

export const ARTICLES: Article[] = [
  {
    id: "identity",
    number: "I",
    title: "Identity & Foundations",
    icon: BookOpen,
    summary: "Who we are and the promise that binds us.",
    clauses: [
      { term: "Name", detail: "Moteiribe Alumni Welfare Group." },
      { term: "Status", detail: "Voluntary, non-political, non-sectarian and strictly non-profit." },
      { term: "Motto", detail: "“Together, We Shall Never Walk Alone.”" },
      { term: "Sub-motto", detail: "One Family · One Mission · One Destiny." },
      { term: "Platforms", detail: "WhatsApp, official meetings, email and other approved channels." },
    ],
  },
  {
    id: "vision",
    number: "II",
    title: "Vision, Mission & Values",
    icon: Eye,
    summary: "The destination, the work, and the character we keep.",
    clauses: [
      {
        term: "Vision",
        detail:
          "A united, compassionate, accountable, innovative and sustainable alumni welfare institution founded on solidarity, dignity and lifelong support.",
      },
      {
        term: "Mission",
        detail:
          "To provide structured mutual support, promote welfare, strengthen alumni unity and advance the collective well-being of members through transparent, inclusive and sustainable systems.",
      },
      {
        term: "Values",
        detail: VALUES.join(" · ") + ".",
      },
    ],
  },
  {
    id: "objectives",
    number: "III",
    title: "Objectives",
    icon: Target,
    summary: "Eleven commitments the group is chartered to fulfil.",
    clauses: [
      { term: "1–2", detail: "Provide emotional, financial and social support in bereavement, and structured emergency support." },
      { term: "3–4", detail: "Promote unity, brotherhood and lifelong networking; maintain transparency and accountability." },
      { term: "5–6", detail: "Foster mutual responsibility and collective support; strengthen relationships with teachers." },
      { term: "7–8", detail: "Create a sustainable welfare structure for future generations; encourage integrity and servant leadership." },
      { term: "9–10", detail: "Establish prudent financial management; protect the dignity and welfare of every member." },
      { term: "11", detail: "Support the Moteiribe Institution wherever possible." },
    ],
  },
  {
    id: "membership",
    number: "IV",
    title: "Membership",
    icon: Users,
    summary: "Who may join, and the rights and duties that follow.",
    clauses: [
      { term: "Eligibility", detail: "Alumni, teachers and honorary members of the Moteiribe family." },
      { term: "Full Members", detail: "Registered alumni — vote, hold office and receive full welfare benefits." },
      { term: "Associate Members", detail: "Teachers — attend, contribute and serve in advisory roles." },
      { term: "Honorary Members", detail: "Recognized supporters of the group's mission." },
      { term: "Rights", detail: "Vote, hold office, access reports, propose amendments and receive fair treatment." },
      { term: "Responsibilities", detail: "Uphold the Constitution, pay contributions, promote unity and participate constructively." },
    ],
  },
  {
    id: "welfare",
    number: "V",
    title: "Welfare Benefits",
    icon: HandHeart,
    summary: "The core heart of the group — bereavement coverage.",
    clauses: [
      { term: "Covered", detail: "A member's parents, spouse, children, or the member themselves. (Siblings and legal guardians are not yet covered.)" },
      { term: "Contribution", detail: "KSh 200 per case, per contributing member." },
      { term: "Payment window", detail: "7 calendar days after a case is announced; deadlines may be extended or paid in instalments for multiple cases." },
      { term: "Emergency support", detail: "Voluntary appeals, a maximum of 4 per year." },
      { term: "Delivery", detail: "Within 14 days of the deadline, or 21 days of announcement — whichever is earlier." },
      { term: "Administration", detail: "5% deduction for operations; 95% goes directly to the beneficiary." },
      { term: "Registration", detail: "KSh 200 one-time fee for new members." },
    ],
  },
  {
    id: "leadership",
    number: "VI",
    title: "Leadership & Governance",
    icon: Landmark,
    summary: "Servant leadership, structured and answerable.",
    clauses: [
      {
        term: "Executive Committee",
        detail:
          "Ten positions: Chairperson, Vice Chairperson, Secretary, Deputy Secretary, Treasurer, Deputy Treasurer, Organizing Secretary, Welfare Coordinator, ICT & Communication Officer, and two Representatives of different genders.",
      },
      {
        term: "Committees",
        detail:
          "Finance & Audit, Welfare, Constitutional Review, Elections, ICT, Membership & Mobilization — plus Resource Mobilisation activated as needed.",
      },
      {
        term: "Trustee Council",
        detail:
          "Advisory body of the Principal (ex-officio) and five senior alumni — bridging the group with the institution and preserving its memory.",
      },
    ],
  },
  {
    id: "meetings",
    number: "VII",
    title: "Meetings & Decisions",
    icon: CalendarClock,
    summary: "How the family gathers and decides.",
    clauses: [
      { term: "AGM", detail: "Once a year, with 21 days' notice." },
      { term: "Special General Meeting", detail: "Convened with 7 days' notice." },
      { term: "Committee meetings", detail: "Held quarterly." },
      { term: "Quorum", detail: "One-third of Active Full Members." },
      { term: "Voting", detail: "Active Full Members only." },
      { term: "Mode", detail: "Physical, virtual or hybrid." },
    ],
  },
  {
    id: "finance",
    number: "VIII",
    title: "Financial Management",
    icon: PieChart,
    summary: "Every shilling accounted for, every year.",
    clauses: [
      { term: "Accounts", detail: "Official bank and Paybill/Till accounts only." },
      { term: "Signatories", detail: "The Treasurer together with the Chairperson or the Secretary." },
      { term: "Reporting", detail: "Quarterly reports to ExCo, a biannual summary to members, and an annual audited report at the AGM." },
      { term: "Audit", detail: "An independent audit every year." },
      { term: "Protection", detail: "No personal liability for officials acting in good faith." },
      { term: "Misuse of funds", detail: "Removal, restitution, disqualification and legal action." },
    ],
  },
  {
    id: "discipline",
    number: "IX",
    title: "Discipline, Ethics & Disputes",
    icon: Gavel,
    summary: "Respect upheld, dignity protected, disputes resolved.",
    clauses: [
      { term: "Offences", detail: "Non-contribution, fraud, hate speech, defamation and conduct that breaks unity." },
      { term: "Sanctions", detail: "Warning, suspension, removal or expulsion — always with a right of appeal to the General Meeting." },
      { term: "Disputes", detail: "Mediation first; if unresolved, binding arbitration. Disputes are never debated at General Meetings." },
    ],
  },
  {
    id: "continuity",
    number: "X",
    title: "Amendments, Review & Continuity",
    icon: RefreshCw,
    summary: "A living document, protected for generations.",
    clauses: [
      { term: "Amendments", detail: "Proposed in writing, 14 days' notice, and passed by two-thirds of Active Full Members at full quorum." },
      { term: "Review", detail: "Every 5 years, or earlier if members resolve to amend." },
      { term: "Digital governance", detail: "Online meetings, voting, records and payments — with data protection and confidentiality assured." },
      { term: "Dissolution", detail: "Requires a 3/4 majority, half of all Active Members and a 2/3 quorum; assets pass to the Moteiribe Institution for welfare, bursaries or infrastructure." },
      { term: "Transitional", detail: "Interim leadership serves until the first elections within 12 months; handover within 14 days." },
    ],
  },
];

export const COVERAGE = [
  { label: "Parents", detail: "Biological or legally adopted" },
  { label: "Spouse", detail: "Legally recognized" },
  { label: "Children", detail: "Biological or legally adopted" },
  { label: "The member", detail: "You are covered too" },
];

export const SUPPORT_FLOW = [
  {
    icon: ClipboardList,
    title: "A case is announced",
    detail: "The Welfare Coordinator notifies the family on approved channels.",
  },
  {
    icon: HandHeart,
    title: "Members contribute",
    detail: "KSh 200 per member via Paybill or bank — within 7 calendar days.",
  },
  {
    icon: BadgeCheck,
    title: "Funds are verified",
    detail: "Treasurer confirms; 5% admin is set aside, 95% is released.",
  },
  {
    icon: Truck,
    title: "Support is delivered",
    detail: "Within 14 days of the deadline — or 21 days of announcement.",
  },
];

export const EXCO_ROLES = [
  "Chairperson",
  "Vice Chairperson",
  "Secretary",
  "Deputy Secretary",
  "Treasurer",
  "Deputy Treasurer",
  "Organizing Secretary",
  "Welfare Coordinator",
  "ICT & Communication Officer",
  "Two Representatives (different genders)",
];

export const COMMITTEES = [
  "Finance & Audit",
  "Welfare",
  "Constitutional Review",
  "Elections",
  "ICT",
  "Membership & Mobilization",
  "Resource Mobilisation (ad hoc)",
];

export interface Testimonial {
  quote: string;
  name: string;
  meta: string;
  initials: string;
  tone: "gold" | "leaf" | "wine" | "navy";
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "When my father passed, the group didn't only send money — they sent presence. Support reached us inside two weeks, exactly the way the constitution promises.",
    name: "James Mwangi",
    meta: "Class of 2007 · Full Member",
    initials: "JM",
    tone: "gold",
  },
  {
    quote:
      "What won me over was the transparency. Quarterly reports, audited accounts, named signatories. This is how a welfare group ought to be run.",
    name: "Amina Hassan",
    meta: "Class of 2012 · Full Member",
    initials: "AH",
    tone: "navy",
  },
  {
    quote:
      "As a teacher I finally feel seen. Associate membership gives us a seat at the table — and a clear path to our own welfare fund.",
    name: "D. Ochieng'",
    meta: "Faculty · Associate Member",
    initials: "DO",
    tone: "leaf",
  },
  {
    quote:
      "One family, one mission, one destiny stopped being a slogan on the day the whole alumni voted on every single clause.",
    name: "Grace Njeri",
    meta: "Class of 2015 · Full Member",
    initials: "GN",
    tone: "wine",
  },
];

export interface Tier {
  name: string;
  who: string;
  fee: string;
  feeNote: string;
  contribution: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export const TIERS: Tier[] = [
  {
    name: "Associate Member",
    who: "For our teachers",
    fee: "KSh 200",
    feeNote: "one-time registration",
    contribution: "Voluntary contributions",
    features: [
      "Attend meetings and contribute to decisions",
      "Emergency support through voluntary appeals",
      "Serve in advisory and committee roles",
      "Path to a dedicated teachers' welfare fund by resolution",
    ],
    cta: "Join as a Teacher",
  },
  {
    name: "Full Member",
    who: "For Moteiribe alumni",
    fee: "KSh 200",
    feeNote: "one-time registration",
    contribution: "KSh 200 per bereavement case",
    features: [
      "Vote and hold any of the 10 executive offices",
      "Full bereavement cover — parents, spouse, children, self",
      "Support delivered within 14 days of the deadline",
      "Access every report, audit and the full constitution",
      "Propose amendments and shape the blueprint",
    ],
    featured: true,
    cta: "Register as Alumni",
  },
  {
    name: "Honorary Member",
    who: "For friends of Moteiribe",
    fee: "By invitation",
    feeNote: "recognized supporters",
    contribution: "Support at your discretion",
    features: [
      "Stand with the family in its mission of solidarity",
      "Invited to the Annual General Meeting",
      "Celebrate and extend the Moteiribe legacy",
    ],
    cta: "Support the Mission",
  },
];

export interface Faq {
  icon: LucideIcon;
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    icon: HeartHandshake,
    q: "What is the bereavement contribution amount?",
    a: "KSh 200 per case, per contributing member.",
  },
  {
    icon: Users,
    q: "Who is covered under bereavement support?",
    a: "A member's parent, spouse, child, or the member themselves. Siblings and legal guardians are not covered yet.",
  },
  {
    icon: CalendarClock,
    q: "What is the payment deadline after a case is announced?",
    a: "7 calendar days.",
  },
  {
    icon: UserPlus,
    q: "What is the new member registration fee?",
    a: "KSh 200, paid once upon joining.",
  },
  {
    icon: PieChart,
    q: "Is there any deduction from contributions?",
    a: "Yes. A 5% administrative deduction covers communication, Paybill charges and delivery costs. 95% goes directly to the beneficiary.",
  },
  {
    icon: ShieldCheck,
    q: "Can new members claim immediately?",
    a: "Currently yes — but a proposed fix is under consideration: 90 days of active membership plus payment of at least 2 cases before claiming.",
  },
  {
    icon: Truck,
    q: "What is the delivery timeline for support?",
    a: "Within 14 days of the deadline, or within 21 days of the announcement — whichever is earlier.",
  },
  {
    icon: ClipboardList,
    q: "How do I propose a constitutional amendment?",
    a: "Submit your proposal in writing to the Secretary. It will be tabled for member consideration.",
  },
  {
    icon: Vote,
    q: "What is the current poll deadline for adoption?",
    a: "Sunday, 31 May 2026, at 11:59 PM.",
  },
  {
    icon: Users,
    q: "Where do I go for more questions or clarity?",
    a: "The Secretary (constitution), the Welfare Coordinator (benefits), or the Treasurer (finance).",
  },
  {
    icon: GraduationCap,
    q: "Can teachers benefit from welfare support?",
    a: "Teachers are valued members. Emergency support: yes, through voluntary appeals. Bereavement: only if members pass a resolution to establish a separate teacher welfare fund.",
  },
  {
    icon: AlertTriangle,
    q: "What happens if I miss 3 mandatory payments?",
    a: "Your membership may cease — but a hardship waiver is available if you communicate early and provide valid reasons.",
  },
  {
    icon: Landmark,
    q: "How are funds managed and protected?",
    a: "Through official bank and Paybill accounts. The Treasurer is a mandatory signatory, with regular reports, audits and transparency guaranteed.",
  },
  {
    icon: BookOpen,
    q: "How often do we review the Constitution?",
    a: "Every 5 years, or earlier if members resolve to make amendments.",
  },
  {
    icon: HeartHandshake,
    q: "What is our guiding motto?",
    a: "“Together, We Shall Never Walk Alone.” A promise of unity. A commitment to compassion. A legacy for generations.",
  },
];

export const NOBEL_PRINCIPLES = [
  "Unity",
  "Compassion",
  "Accountability",
  "Integrity",
  "Service",
  "Excellence",
];

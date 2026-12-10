export const FIRM_INFO = {
  name: 'Zamar Legal Consult and Associates',
  shortName: 'Zamar Legal Consult',
  category: 'Legal Services',
  address: '29 Old Ewu Road, Akho, Irrua, Edo State, Nigeria',
  phoneDisplay: '0703 375 9430',
  phoneHref: 'tel:+2347033759430',
  whatsappNumber: '2347033759430',
  whatsappBaseUrl: 'https://wa.me/2347033759430',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=29+Old+Ewu+Road,+Akho,+Irrua,+Edo+State,+Nigeria',
  disclaimer:
    'General information published on this website is provided solely for educational and informational purposes. It does not constitute personalised legal advice, nor does viewing this website or sending an enquiry automatically establish a lawyer-client relationship with Zamar Legal Consult and Associates.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${FIRM_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface PracticeService {
  name: string;
  summary: string;
}

export interface PracticeCategory {
  id: string;
  index: string;
  title: string;
  overview: string;
  services: PracticeService[];
}

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  {
    id: 'litigation-dispute-resolution',
    index: '01',
    title: 'Litigation and Dispute Resolution',
    overview:
      'Structured representation in civil disputes, contractual claims, environmental matters, and negotiated or mediated settlements.',
    services: [
      {
        name: 'Civil Litigation',
        summary:
          'Representation in non-criminal disputes involving personal rights, civil obligations, and contested claims before competent courts.',
      },
      {
        name: 'Contract and Agreement Litigation',
        summary:
          'Legal representation regarding breach of contract, disputed performance, enforcement of terms, and contractual remedies.',
      },
      {
        name: 'Environmental Litigation',
        summary:
          'Representation in disputes concerning environmental harm, land and resource impact, and regulatory compliance obligations.',
      },
      {
        name: 'Legal Settlements',
        summary:
          'Structuring, negotiating, and documenting formal out-of-court settlement agreements to bring disputes to a clear close.',
      },
      {
        name: 'Mediation',
        summary:
          'Facilitated alternative dispute resolution supporting parties to reach mutually acceptable terms without protracted trial proceedings.',
      },
    ],
  },
  {
    id: 'corporate-commercial-law',
    index: '02',
    title: 'Corporate and Commercial Law',
    overview:
      'Advisory and contentious support for commercial arrangements, corporate disputes, and financial insolvency or bankruptcy proceedings.',
    services: [
      {
        name: 'Business Transactions',
        summary:
          'Legal support for commercial agreements, vendor and service arrangements, joint ventures, and day-to-day business dealings.',
      },
      {
        name: 'Corporate Litigation',
        summary:
          'Advocacy in disputes involving company governance, shareholder or partner disagreements, and commercial operations.',
      },
      {
        name: 'Bankruptcy Representation',
        summary:
          'Representation and guidance in insolvency, debt restructuring, creditor-debtor negotiations, and bankruptcy proceedings.',
      },
    ],
  },
  {
    id: 'property-real-estate-law',
    index: '03',
    title: 'Property and Real Estate Law',
    overview:
      'Assistance with land and property title documentation as well as representation in contested property and land disputes.',
    services: [
      {
        name: 'Property Litigation',
        summary:
          'Court representation in disputes over land ownership, possession, trespass, boundaries, and contested property transactions.',
      },
      {
        name: 'Property Title Services',
        summary:
          'Review and preparation of title documentation, deed instruments, and due diligence steps connected to property transfers.',
      },
    ],
  },
  {
    id: 'employment-labour-education',
    index: '04',
    title: 'Employment, Labour and Education Matters',
    overview:
      'Legal representation addressing workplace obligations, labour disputes, and contentious matters in the education sector.',
    services: [
      {
        name: 'Employment Litigation',
        summary:
          'Representation for employers or employees in disputes concerning employment contracts, termination, and workplace entitlements.',
      },
      {
        name: 'Labour Litigation',
        summary:
          'Advocacy in industrial and collective labour disputes, workplace standards, and related statutory proceedings.',
      },
      {
        name: 'Education Litigation',
        summary:
          'Legal representation in disputes involving educational institutions, administrative decisions, staff, or student matters.',
      },
    ],
  },
  {
    id: 'documentation-advisory',
    index: '05',
    title: 'Legal Documentation and Advisory Services',
    overview:
      'Preventive legal guidance, early matter evaluations, formal instruments, estate planning documents, and pro bono support.',
    services: [
      {
        name: 'Legal Advice',
        summary:
          'Clear legal opinions and practical consultations helping individuals and organisations understand their rights and options.',
      },
      {
        name: 'Case Assessments',
        summary:
          'Early evaluation of facts, documents, potential risks, and procedural options before committing to formal legal action.',
      },
      {
        name: 'Power of Attorney',
        summary:
          'Drafting and review of formal instruments authorising a trusted representative to act on specified personal, property, or business matters.',
      },
      {
        name: 'Will Writing',
        summary:
          'Careful preparation of testamentary instruments to clearly record asset distribution wishes and estate administration appointments.',
      },
      {
        name: 'Pro Bono Representation',
        summary:
          'Public-interest legal representation offered without fee in qualifying matters as confirmed by the firm.',
      },
    ],
  },
  {
    id: 'criminal-defence-appellate',
    index: '06',
    title: 'Criminal Defence and Appellate Advocacy',
    overview:
      'Focused representation defending individuals facing criminal allegations and presenting appeals before appellate courts.',
    services: [
      {
        name: 'Criminal Defence and Litigation',
        summary:
          'Representation protecting procedural rights and mounting a structured defence across criminal investigations and court trials.',
      },
      {
        name: 'Appellate Advocacy',
        summary:
          'Preparation of appellate briefs, review of trial records, and oral advocacy in appeals challenging lower court decisions.',
      },
    ],
  },
];

export const ALL_SERVICES: string[] = PRACTICE_CATEGORIES.flatMap((cat) =>
  cat.services.map((s) => s.name)
);

export interface LegalResourceArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
  keyTakeaways: string[];
}

export const LEGAL_RESOURCES: LegalResourceArticle[] = [
  {
    id: 'property-documentation-nigeria',
    category: 'Property Law',
    readTime: '5 min read',
    title: 'Essential Property Title Checks Before Purchasing Land in Nigeria',
    summary:
      'An educational overview of why verifying title documents, survey plans, and family or statutory consent matters prior to completing a real estate transaction.',
    sections: [
      {
        heading: 'Understanding Root of Title',
        body: 'In Nigerian property practice, ownership rests on a clear and unbroken chain of title. Depending on the history of the land, relevant records may include a Certificate of Occupancy, a registered Deed of Assignment, a Deed of Conveyance, or verifiable customary grant documentation.',
      },
      {
        heading: 'Physical Inspection and Survey Verification',
        body: 'Document review alone is rarely sufficient. Buyers customarily verify survey coordinates at the relevant State Lands Registry or Surveyor-General office to confirm that the land is not under government acquisition, committed for public use, or subject to overlapping claims.',
      },
      {
        heading: 'Executing Written Instruments Properly',
        body: 'A properly drafted Contract of Sale followed by a Deed of Assignment, stamp duty assessment, and perfection steps—including Governor’s Consent where required under the Land Use Act—helps protect the buyer against future title challenges.',
      },
    ],
    keyTakeaways: [
      'Confirm the seller’s capacity to transfer title before paying consideration.',
      'Check survey boundaries and registry status independently.',
      'Ensure transfer instruments are properly stamped and registered.',
    ],
  },
  {
    id: 'structuring-business-agreements',
    category: 'Business & Contracts',
    readTime: '4 min read',
    title: 'Key Clauses That Reduce Commercial Agreement Disputes',
    summary:
      'How clearly defined deliverables, payment timelines, termination provisions, and dispute resolution clauses protect Nigerian businesses and service providers.',
    sections: [
      {
        heading: 'Defining Scope and Payment Mechanics',
        body: 'Many commercial disputes arise not from bad faith, but from vague scope descriptions or ambiguous payment triggers. Written contracts should specify milestones, acceptance criteria, invoicing timelines, and late-payment consequences.',
      },
      {
        heading: 'Termination and Force Majeure Clauses',
        body: 'A balanced agreement explains how either party may exit if obligations are breached or if extraordinary events beyond a party’s control prevent performance, together with notice periods and handover duties.',
      },
      {
        heading: 'Built-In Dispute Resolution Steps',
        body: 'Including a clear escalation clause—such as mandatory good-faith negotiation or mediation prior to litigation—often preserves business relationships and lowers the cost of resolving commercial disagreements.',
      },
    ],
    keyTakeaways: [
      'Record commercial promises in signed writing rather than informal messages.',
      'Specify notice periods and remedies for non-performance.',
      'Include a clear mediation or jurisdiction clause before signing.',
    ],
  },
  {
    id: 'employment-rights-obligations',
    category: 'Employment & Labour',
    readTime: '5 min read',
    title: 'Understanding Written Employment Terms and Termination Notice',
    summary:
      'A general guide to written particulars of employment, disciplinary fairness, and contractual notice requirements for employers and employees.',
    sections: [
      {
        heading: 'Written Particulars of Employment',
        body: 'Clear written terms protect both employers and workers by setting out job responsibilities, remuneration, working hours, leave entitlements, and applicable workplace policies from the outset of the engagement.',
      },
      {
        heading: 'Notice Periods and Payment in Lieu',
        body: 'Under Nigerian labour principles and general contract law, termination of an employment relationship ordinarily requires the agreed contractual notice period—or statutory minimum notice where applicable—or payment of salary in lieu of notice.',
      },
      {
        heading: 'Fair Hearing in Disciplinary Matters',
        body: 'Where misconduct is alleged, following documented internal disciplinary procedures and giving the affected employee an opportunity to respond reduces legal exposure and promotes workplace fairness.',
      },
    ],
    keyTakeaways: [
      'Maintain signed letters of engagement and updated staff handbooks.',
      'Observe contractual or statutory notice obligations upon exit.',
      'Document queries and responses during workplace disciplinary steps.',
    ],
  },
  {
    id: 'mediation-vs-litigation',
    category: 'Dispute Resolution',
    readTime: '4 min read',
    title: 'Choosing Between Mediation, Settlement Negotiation, and Litigation',
    summary:
      'Practical considerations when evaluating whether a civil or commercial disagreement is best addressed through mediation, structured settlement, or court proceedings.',
    sections: [
      {
        heading: 'When Early Case Assessment Helps',
        body: 'Before filing court processes, an objective review of available evidence, contractual clauses, and limitation periods clarifies the strengths and practical risks of each pathway.',
      },
      {
        heading: 'The Role of Mediation and Legal Settlements',
        body: 'Mediation gives parties greater control over timelines, privacy, and creative commercial solutions. Once terms are agreed, reducing them into a formal, enforceable settlement agreement prevents future ambiguity.',
      },
      {
        heading: 'When Court Litigation Is Necessary',
        body: 'Where urgent injunctive relief is needed, a party refuses to engage in good faith, or binding judicial interpretation is required, civil or appellate litigation provides authoritative court orders.',
      },
    ],
    keyTakeaways: [
      'Gather contracts, correspondence, and receipts before seeking a case assessment.',
      'Consider mediation when ongoing relationships or speed are priorities.',
      'Formalise any negotiated compromise in a signed legal settlement agreement.',
    ],
  },
];

export const ILLUSTRATIVE_IMAGES = {
  courthouseHero: '/src/assets/images/hero_courthouse_facade_1796917669965.jpg',
  lawLibrary: '/src/assets/images/law_library_volumes_1796917670522.jpg',
  consultationRoom: '/src/assets/images/legal_consultation_room_1796917672091.jpg',
  legalDesk: '/src/assets/images/legal_brief_desk_1796917671096.jpg',
  scalesOfJustice: '/src/assets/images/bronze_scales_stone_1796917671238.jpg',
} as const;

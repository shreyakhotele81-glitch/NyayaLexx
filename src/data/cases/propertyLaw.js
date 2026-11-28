/**
 * Property Law — 6 Landmark Judgments
 * Source: notes.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'India Code (Transfer of Property Act)', url: 'https://www.indiacode.nic.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const PROPERTY_LAW_CASES = [
  {
    id: 'narandas-karsondas-1977-property',
    canonicalKey: 'narandas-karsondas-1977',
    slug: 'narandas-karsondas-v-s-a-kamtam-1977',
    title: 'Narandas Karsondas v. S.A. Kamtam',
    year: 1977,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1977) 3 SCC 247; AIR 1977 SC 774',
    subject: 'Property Law',
    judges: [],
    summary:
      'Explained that under Section 54 of the Transfer of Property Act, a contract for sale does not by itself create an interest in or charge on immovable property, nor extinguish a mortgagor’s equity of redemption without valid conveyance.',
    background:
      'A mortgage and attempted private sale raised questions on when ownership passes and whether a mortgagor’s statutory right of redemption can be extinguished before a registered conveyance.',
    legalIssues: [
      'Does a contract for sale itself create an interest in immovable property or extinguish the equity of redemption?',
    ],
    petitionerArguments: ['An agreement/auction step had not completed valid transfer, preserving redemption rights.'],
    respondentArguments: ['The sale contract created rights defeating the mortgagor’s equity of redemption.'],
    judgment:
      'The Supreme Court held that a contract for sale does not itself create any interest in or charge on immovable property; transfer and extinguishment of redemption rights require strict compliance with statutory conveyance and registration requirements.',
    legalPrinciples: ['Agreement to Sell Creates No Interest in Property (Section 54 TPA)', 'Protection of Equity of Redemption (Section 60 TPA)'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Property & Contract Statutes',
        provisions: [
          'Transfer of Property Act, 1882 Sections 54, 60, and 69',
          'Registration Act, 1908 Section 17',
          'Indian Contract Act, 1872',
        ],
      },
    ],
    legalKeywords: ['Contract for Sale', 'Section 54 TPA', 'Equity of Redemption', 'Mortgage', 'Registration Act'],
    constitutionalImpact: 'Foundational distinction between executory sale contracts and completed title transfers.',
    longTermImpact: 'Relied upon in Suraj Lamp (2012) to curb unregistered property transfers.',
    timeline: [{ year: '1977', event: 'Supreme Court distinguishes contract for sale from conveyance of title.' }],
    relatedCases: ['suraj-lamp-2012-property'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'rame-gowda-2004-property',
    canonicalKey: 'rame-gowda-2004',
    slug: 'rame-gowda-v-m-varadappa-naidu-2004',
    title: 'Rame Gowda v. M. Varadappa Naidu',
    year: 2004,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2004) 1 SCC 769',
    subject: 'Property Law',
    judges: [],
    summary:
      'Held that a person in "settled possession" is protected against forcible dispossession; even a true owner cannot resort to self-help and must recover possession through due process of law.',
    background:
      'In a land possession dispute, the Court examined whether a party claiming better title could forcibly evict someone in long-standing settled possession.',
    legalIssues: [
      'Can a person claiming ownership use force to remove an occupant in settled possession?',
    ],
    petitionerArguments: ['Settled peaceful possession cannot be disturbed except by due process of law.'],
    respondentArguments: ['An owner with better title has the right to enter and reclaim property.'],
    judgment:
      'The Supreme Court held that settled possession is protected against forcible dispossession. Even a true owner must recover possession through due process of law rather than self-help (while noting possession alone does not confer ownership).',
    legalPrinciples: ['Protection of Settled Possession', 'Prohibition of Forcible Dispossession / Self-Help', 'Due Process of Law'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Specific Relief Act, 1963',
        provisions: ['Section 6', 'Principles of Possession & Due Process'],
      },
    ],
    legalKeywords: ['Settled Possession', 'Section 6 Specific Relief Act', 'Forcible Dispossession', 'Due Process'],
    constitutionalImpact: 'Reinforces rule of law over private self-help in immovable property disputes.',
    longTermImpact: 'Leading authority defining the ingredients of "settled possession".',
    timeline: [{ year: '2004', event: 'Supreme Court protects settled possession against forcible dispossession.' }],
    relatedCases: ['ravinder-kaur-grewal-2019-property', 'thummala-krishna-rao-1982-property'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'suraj-lamp-2012-property',
    canonicalKey: 'suraj-lamp-2012',
    slug: 'suraj-lamp-and-industries-pvt-ltd-v-state-of-haryana-2012',
    title: 'Suraj Lamp and Industries Pvt. Ltd. v. State of Haryana',
    year: 2012,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2012) 1 SCC 656',
    subject: 'Property Law',
    judges: [],
    summary:
      'Held that Agreement to Sell / General Power of Attorney (GPA) / Will transactions do not convey legal title to immovable property; valid sale requires a duly stamped and registered conveyance deed.',
    background:
      'Widespread real-estate practice used Agreement to Sell, GPA, and Will bundles as informal substitutes for registered sale deeds to evade stamp duty and registration.',
    legalIssues: [
      'Do SA/GPA/Will transactions by themselves transfer ownership of immovable property?',
    ],
    petitionerArguments: ['Market practice treated irrevocable GPA sales as transferring ownership rights.'],
    respondentArguments: ['Transfer of Property Act Section 54 and Registration Act require a registered deed of conveyance.'],
    judgment:
      'The Supreme Court held that SA/GPA/Will transactions do not convey title or create an interest in immovable property; sale requires a duly stamped and registered conveyance deed (without prohibiting genuine powers of attorney or development agreements).',
    legalPrinciples: ['No Conveyance of Title via GPA/Agreement to Sell/Will', 'Mandatory Registered Deed under Section 54 TPA'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Property & Registration Statutes',
        provisions: [
          'Transfer of Property Act, 1882 Section 54',
          'Registration Act, 1908',
          'Powers of Attorney Act, 1882',
          'Stamp laws',
        ],
      },
    ],
    legalKeywords: ['Suraj Lamp', 'GPA Sale', 'Section 54 TPA', 'Registered Sale Deed', 'Title Conveyance'],
    constitutionalImpact: 'Curbed revenue evasion, black money, and defective title chains in Indian real estate.',
    longTermImpact: 'Landmark authority cited in almost every Indian immovable property title dispute.',
    timeline: [{ year: '2012', event: 'Supreme Court invalidates GPA/Will substitutes as conveyances of title.' }],
    relatedCases: ['narandas-karsondas-1977-property'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'kt-plantation-2011-property',
    canonicalKey: 'kt-plantation-2011',
    slug: 'k-t-plantation-pvt-ltd-v-state-of-karnataka-2011',
    title: 'K.T. Plantation Pvt. Ltd. v. State of Karnataka',
    year: 2011,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2011) 9 SCC 1',
    subject: 'Property Law',
    judges: [],
    summary:
      'Constitution Bench defined the constitutional scope of Article 300A after property ceased to be a Fundamental Right, holding deprivation of property must be under valid non-arbitrary law serving public purpose.',
    background:
      'Challenging land acquisition under Karnataka legislation, the Court examined what constitutional protections attach to private property under Article 300A post-44th Amendment.',
    legalIssues: [
      'What constitutional requirements govern deprivation of property under Article 300A?',
    ],
    petitionerArguments: ['Deprivation without fair compensation and public purpose is unconstitutional under Article 300A and the rule of law.'],
    respondentArguments: ['Post-44th Amendment, property is no longer a Fundamental Right under Part III.'],
    judgment:
      'The Supreme Court held that deprivation under Article 300A must be backed by valid legislation and cannot be arbitrary; public purpose and compensation considerations remain relevant constitutional checks even though Article 300A differs from repealed Article 31.',
    legalPrinciples: ['Constitutional Right to Property under Article 300A', 'Public Purpose and Non-Arbitrariness in Acquisition'],
    constitutionalArticles: ['Article 300A'],
    statutes: [
      { name: 'Constitution of India', provisions: ['Article 300A', 'Repealed Article 31 context'] },
    ],
    legalKeywords: ['Article 300A', 'Right to Property', 'Land Acquisition', 'Public Purpose', 'Compensation'],
    constitutionalImpact: 'Leading Constitution Bench exposition of Article 300A and rule-of-law checks on expropriation.',
    longTermImpact: 'Anchor precedent for constitutional challenges to State property acquisition.',
    timeline: [{ year: '2011', event: 'Constitution Bench defines Article 300A safeguards in K.T. Plantation.' }],
    relatedCases: ['kesavananda-bharati-1973-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ravinder-kaur-grewal-2019-property',
    canonicalKey: 'ravinder-kaur-grewal-2019',
    slug: 'ravinder-kaur-grewal-v-manjit-kaur-2019',
    title: 'Ravinder Kaur Grewal v. Manjit Kaur',
    year: 2019,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2019) 8 SCC 729',
    subject: 'Property Law',
    judges: [],
    summary:
      'Resolved conflicting precedent by holding that adverse possession perfected for the statutory period under Article 65 Limitation Act can be used as a sword by a plaintiff to sue for declaration and recovery of possession, not merely as a shield.',
    background:
      'Plaintiffs claiming title via long, open, continuous, and hostile possession sought declaration and recovery. Prior rulings had doubted whether adverse possession could support an affirmative suit.',
    legalIssues: [
      'Can adverse possession be pleaded as a basis for a plaintiff’s suit (sword), or only as a defence (shield)?',
    ],
    petitionerArguments: ['Once title vests by adverse possession after 12 years under Article 65, the possessor may sue to protect and recover it.'],
    respondentArguments: ['Earlier precedent treated adverse possession solely as a defensive plea.'],
    judgment:
      'The Supreme Court held a plaintiff may sue on title perfected by adverse possession, provided open, continuous, hostile possession for the full statutory period with nec vi, nec clam, nec precario is strictly pleaded and proved.',
    legalPrinciples: ['Adverse Possession as Sword and Shield', 'Articles 64 & 65 Limitation Act, 1963'],
    constitutionalArticles: [],
    statutes: [
      { name: 'Limitation & Relief Statutes', provisions: ['Limitation Act, 1963 Articles 64 and 65', 'Specific Relief Act, 1963'] },
    ],
    legalKeywords: ['Adverse Possession', 'Limitation Act Article 65', 'Hostile Possession', 'Sword and Shield'],
    constitutionalImpact: 'Settled a major civil-litigation conflict over title perfected by prescription.',
    longTermImpact: 'Leading modern precedent governing adverse possession pleadings and proof.',
    timeline: [{ year: '2019', event: 'Three-judge Bench holds adverse possession can be used offensively by plaintiffs.' }],
    relatedCases: ['rame-gowda-2004-property'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'thummala-krishna-rao-1982-property',
    canonicalKey: 'thummala-krishna-rao-1982',
    slug: 'government-of-andhra-pradesh-v-thummala-krishna-rao-1982',
    title: 'Government of Andhra Pradesh v. Thummala Krishna Rao',
    year: 1982,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1982) 2 SCC 134; AIR 1982 SC 1081',
    subject: 'Property Law',
    judges: [],
    summary:
      'Held that summary eviction powers under land encroachment statutes cannot be invoked by the State to adjudicate or bypass a bona fide, long-standing dispute over title.',
    background:
      'The State initiated summary eviction under the Andhra Pradesh Land Encroachment Act despite a genuine, complicated dispute regarding ownership and long occupation.',
    legalIssues: [
      'Can administrative summary eviction powers be used where a bona fide title dispute requires civil adjudication?',
    ],
    petitionerArguments: ['The statute empowered revenue authorities to evict unauthorised occupants of government land summarily.'],
    respondentArguments: ['The State cannot act as judge in its own cause where title is genuinely disputed.'],
    judgment:
      'The Supreme Court held summary eviction cannot resolve a bona fide title dispute; the State must establish title in civil court rather than summarily evicting a long-standing bona fide claimant.',
    legalPrinciples: ['Limits on Summary Administrative Eviction', 'Bona Fide Title Disputes Require Civil Adjudication'],
    constitutionalArticles: ['Article 226'],
    statutes: [
      {
        name: 'Encroachment & Constitutional Provisions',
        provisions: ['Andhra Pradesh Land Encroachment Act, 1905 Sections 3, 6, and 7', 'Constitution Article 226'],
      },
    ],
    legalKeywords: ['Summary Eviction', 'Bona Fide Title Dispute', 'Land Encroachment', 'Article 226'],
    constitutionalImpact: 'Safeguards citizens against arbitrary administrative dispossession by the State.',
    longTermImpact: 'Widely invoked in High Court writ petitions challenging municipal and revenue eviction notices.',
    timeline: [{ year: '1982', event: 'Supreme Court bars summary eviction in bona fide title disputes.' }],
    relatedCases: ['rame-gowda-2004-property'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

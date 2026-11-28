/**
 * Constitutional Law — 15 Landmark Judgments
 * Source: notes1.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'Supreme Court eSCR', url: 'https://main.sci.gov.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const CONSTITUTIONAL_LAW_CASES = [
  {
    id: 'golaknath-1967-constitutional',
    canonicalKey: 'golaknath-1967',
    slug: 'i-c-golaknath-v-state-of-punjab-1967',
    title: 'I.C. Golaknath v. State of Punjab',
    year: 1967,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1967 SC 1643; (1967) 2 SCR 762',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'The Supreme Court held that Parliament could not amend Fundamental Rights under Article 368, treating a constitutional amendment as "law" under Article 13(2) and applying the doctrine of prospective overruling.',
    background:
      'The Golaknath family owned agricultural land in Punjab. The State introduced land reform laws to impose ceilings on landholdings and acquire surplus land for redistribution. The family challenged the Punjab Security of Land Tenures Act, 1953, arguing that it violated their Fundamental Rights, particularly the right to property.',
    legalIssues: [
      'Whether Parliament had the power to amend Fundamental Rights through Article 368 of the Constitution.',
      'Whether a constitutional amendment constitutes "law" within the meaning of Article 13(2).',
    ],
    petitionerArguments: [
      'The Punjab Security of Land Tenures Act, 1953 infringed the family’s Fundamental Rights, particularly the right to property.',
      'Parliament cannot abridge or take away Fundamental Rights through constitutional amendments under Article 368.',
    ],
    respondentArguments: [
      'Parliament’s constituent power under Article 368 is sovereign and enables amendment of any constitutional provision, including Part III Fundamental Rights.',
    ],
    judgment:
      'The Supreme Court held that Parliament could not amend Fundamental Rights. It ruled that a constitutional amendment was "law" under Article 13(2). The Court applied the doctrine of prospective overruling, meaning the ruling would operate prospectively rather than invalidating earlier amendments.',
    legalPrinciples: [
      'Limits on Amending Fundamental Rights',
      'Constitutional Amendment as Law under Article 13(2)',
      'Doctrine of Prospective Overruling',
    ],
    constitutionalArticles: ['Article 13(2)', 'Article 368'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 13(2)', 'Article 368'],
      },
      {
        name: 'Punjab Security of Land Tenures Act, 1953',
        provisions: ['Land ceiling provisions'],
      },
    ],
    legalKeywords: [
      'Fundamental Rights',
      'Prospective Overruling',
      'Article 13(2)',
      'Article 368',
      'Right to Property',
      'Land Reforms',
    ],
    constitutionalImpact:
      'Established a major constitutional check on Parliament’s amending power under Article 368 and introduced the doctrine of prospective overruling into Indian constitutional jurisprudence.',
    longTermImpact:
      'Prompted Parliament to enact the 24th Constitutional Amendment Act, 1971, which later led to the landmark 13-judge review in Kesavananda Bharati v. State of Kerala (1973).',
    timeline: [
      { year: '1953', event: 'Punjab Security of Land Tenures Act enacted imposing landholding ceilings.' },
      { year: '1967', event: 'Supreme Court holds Parliament cannot amend Fundamental Rights and applies prospective overruling.' },
      { year: '1973', event: 'Reconsidered by the 13-judge Bench in Kesavananda Bharati v. State of Kerala.' },
    ],
    relatedCases: ['kesavananda-bharati-1973-constitutional', 'minerva-mills-1980-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'kesavananda-bharati-1973-constitutional',
    canonicalKey: 'kesavananda-bharati-1973',
    slug: 'kesavananda-bharati-v-state-of-kerala-1973',
    title: 'Kesavananda Bharati v. State of Kerala',
    year: 1973,
    date: '24 April 1973',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1973) 4 SCC 225; AIR 1973 SC 1461',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'A historic 13-judge Constitution Bench held that while Parliament may amend any part of the Constitution under Article 368, it cannot alter or destroy the Basic Structure of the Constitution.',
    background:
      'Kesavananda Bharati was the head of Edneer Mutt in Kerala. The Kerala government introduced land reform legislation that affected the property and rights of the religious institution. He challenged the Kerala Land Reforms Act, arguing it infringed his Fundamental Rights. The case also challenged the validity of the 24th, 25th, and 29th Constitutional Amendments.',
    legalIssues: [
      'Whether Parliament can amend any part of the Constitution, including Fundamental Rights, under Article 368.',
      'Whether the 24th, 25th, and 29th Constitutional Amendments are constitutionally valid.',
      'Whether there are implied substantive limits on Parliament’s constituent amending power.',
    ],
    petitionerArguments: [
      'The Kerala Land Reforms Act infringed Fundamental Rights relating to religious institutions and property.',
      'Parliament’s amending power under Article 368 cannot be used to destroy essential constitutional guarantees and Fundamental Rights.',
    ],
    respondentArguments: [
      'Under Article 368 as amended by the 24th Amendment, Parliament possesses unlimited constituent power to amend any provision of the Constitution.',
    ],
    judgment:
      'The Supreme Court held that Parliament can amend any part of the Constitution, including Fundamental Rights. However, Parliament cannot alter or destroy the basic structure of the Constitution. This principle became known as the Basic Structure Doctrine.',
    legalPrinciples: [
      'Basic Structure Doctrine',
      'Limited Amending Power under Article 368',
      'Constitutional Supremacy & Judicial Review',
    ],
    constitutionalArticles: ['Article 13', 'Article 25', 'Article 26', 'Article 31', 'Article 368'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: [
          'Article 13',
          'Article 25',
          'Article 26',
          'Article 31',
          'Article 368',
          '24th Constitutional Amendment',
          '25th Constitutional Amendment',
          '29th Constitutional Amendment',
        ],
      },
      {
        name: 'Kerala Land Reforms Act',
        provisions: ['Land reform restrictions'],
      },
    ],
    legalKeywords: [
      'Basic Structure',
      'Basic Structure Doctrine',
      'Fundamental Rights',
      'Article 368',
      'Judicial Review',
      'Constitutional Supremacy',
      'Federalism',
      'Secularism',
    ],
    constitutionalImpact:
      'Established the Basic Structure Doctrine as the cornerstone of Indian constitutionalism, ensuring that constitutional identity cannot be dismantled by majoritarian amendment.',
    longTermImpact:
      'Formed the foundation for subsequent landmark decisions including Indira Nehru Gandhi v. Raj Narain (1975), Minerva Mills (1980), S.R. Bommai (1994), and I.R. Coelho (2007).',
    timeline: [
      { year: '1971', event: '24th, 25th, and 29th Constitutional Amendments enacted.' },
      { year: '24 April 1973', event: '13-judge Bench pronounces the Basic Structure Doctrine.' },
      { year: '2007', event: 'I.R. Coelho reaffirms 24 April 1973 as the cut-off date for Ninth Schedule review.' },
    ],
    relatedCases: [
      'golaknath-1967-constitutional',
      'indira-gandhi-1975-constitutional',
      'minerva-mills-1980-constitutional',
      'ir-coelho-2007-constitutional',
    ],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'indira-gandhi-1975-constitutional',
    canonicalKey: 'indira-nehru-gandhi-1975',
    slug: 'indira-nehru-gandhi-v-raj-narain-1975',
    title: 'Indira Nehru Gandhi v. Raj Narain',
    year: 1975,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '1975 Supp SCC 1; AIR 1975 SC 2299',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'The Supreme Court struck down Article 329A(4) inserted by the 39th Constitutional Amendment, holding that free and fair elections, rule of law, equality, and judicial review form part of the Basic Structure.',
    background:
      'Indira Gandhi contested the 1971 Lok Sabha election from Rae Bareli against Raj Narain, who challenged her election alleging corrupt electoral practices. The Allahabad High Court found her guilty of certain electoral practices and declared her election void. While the appeal was pending before the Supreme Court, Parliament passed the 39th Constitutional Amendment inserting Article 329A(4), seeking to exclude judicial scrutiny of the Prime Minister’s election.',
    legalIssues: [
      'Whether Article 329A(4), inserted by the 39th Constitutional Amendment to bar judicial review of the Prime Minister’s election, violated the Basic Structure of the Constitution.',
    ],
    petitionerArguments: [
      'The 39th Constitutional Amendment validly placed election disputes of high constitutional office-holders beyond judicial challenge.',
    ],
    respondentArguments: [
      'Excluding judicial review and validating an election through constitutional amendment destroyed democracy, rule of law, equality, and free and fair elections.',
    ],
    judgment:
      'The Supreme Court struck down Article 329A(4) as unconstitutional. It held that free and fair elections, rule of law, equality, and judicial review are essential features of the basic structure, and Parliament cannot use its amending power to insulate an election from judicial scrutiny.',
    legalPrinciples: [
      'Free and Fair Elections as Basic Structure',
      'Rule of Law and Equality',
      'Judicial Review Cannot Be Excluded by Amendment',
    ],
    constitutionalArticles: ['Article 14', 'Article 329A(4)', 'Article 368'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 329A(4)', 'Article 368', '39th Constitutional Amendment'],
      },
      {
        name: 'Representation of the People Act, 1951',
        provisions: ['Electoral dispute and corrupt practice provisions'],
      },
    ],
    legalKeywords: [
      'Basic Structure',
      'Free and Fair Elections',
      'Rule of Law',
      'Judicial Review',
      'Article 14',
      '39th Amendment',
    ],
    constitutionalImpact:
      'Marked the first major application of the Kesavananda Bharati Basic Structure Doctrine to invalidate a constitutional amendment.',
    longTermImpact:
      'Cemented free and fair elections and separation of judicial power as inviolable features of Indian constitutional democracy.',
    timeline: [
      { year: '1971', event: 'Rae Bareli Lok Sabha election contested and challenged by Raj Narain.' },
      { year: '1975', event: 'Allahabad High Court sets aside election; Parliament enacts 39th Constitutional Amendment.' },
      { year: '1975', event: 'Supreme Court strikes down Article 329A(4) as violating the Basic Structure.' },
    ],
    relatedCases: ['kesavananda-bharati-1973-constitutional', 'minerva-mills-1980-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'adm-jabalpur-1976-constitutional',
    canonicalKey: 'adm-jabalpur-1976',
    slug: 'adm-jabalpur-v-shivakant-shukla-1976',
    title: 'ADM Jabalpur v. Shivakant Shukla',
    year: 1976,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1976) 2 SCC 521; AIR 1976 SC 1207',
    subject: 'Constitutional Law',
    judges: ['Justice H.R. Khanna (Dissenting)'],
    summary:
      'In a controversial 4:1 Emergency-era decision (later expressly overruled in Puttaswamy 2017), the majority barred habeas corpus petitions during suspension of Article 21, while Justice H.R. Khanna delivered a historic dissent.',
    background:
      'Following the declaration of a National Emergency in 1975, several political leaders and individuals were arrested and detained under preventive detention laws without ordinary criminal trial. They approached various High Courts through habeas corpus petitions arguing their detention was illegal.',
    legalIssues: [
      'Whether individuals could maintain habeas corpus petitions to enforce personal liberty during a Presidential Order suspending enforcement of Article 21 under Article 359.',
    ],
    petitionerArguments: [
      'The Central Government argued that when a Presidential Order under Article 359 suspended enforcement of Article 21 during the Emergency, detainees had no standing to seek habeas corpus writs.',
    ],
    respondentArguments: [
      'Detainees contended that the rule of law and personal liberty cannot be extinguished arbitrarily, and High Courts retained jurisdiction to examine illegal detention.',
    ],
    judgment:
      'By a 4:1 majority, the Supreme Court held that during the Emergency, when the Presidential Order was in force, detainees could not approach courts to enforce personal liberty through habeas corpus. Justice H.R. Khanna dissented, stating that the right to life and liberty could not be taken away merely because Article 21 was suspended. The judgment was later expressly overruled in Justice K.S. Puttaswamy v. Union of India (2017).',
    legalPrinciples: [
      'Emergency Suspension of Remedies (Overruled)',
      'Justice H.R. Khanna’s Dissent on Inalienable Right to Life and Liberty',
      'Expressly Overruled in Puttaswamy (2017)',
    ],
    constitutionalArticles: ['Article 21', 'Article 226', 'Article 352', 'Article 359'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 21', 'Article 226', 'Article 352', 'Article 359'],
      },
    ],
    legalKeywords: [
      'Habeas Corpus',
      'Emergency',
      'Article 21',
      'Preventive Detention',
      'Justice H.R. Khanna Dissent',
      'Overruled',
    ],
    constitutionalImpact:
      'Led directly to the 44th Constitutional Amendment ensuring Article 20 and Article 21 can never be suspended even during an Emergency.',
    longTermImpact:
      'Justice H.R. Khanna’s dissent was vindicated when the nine-judge Bench in Justice K.S. Puttaswamy (2017) expressly overruled ADM Jabalpur.',
    timeline: [
      { year: '1975', event: 'National Emergency declared; preventive detentions and habeas corpus petitions filed.' },
      { year: '1976', event: '4:1 majority denies habeas corpus; Justice H.R. Khanna records historic dissent.' },
      { year: '2017', event: 'Expressly overruled by 9-judge Bench in Justice K.S. Puttaswamy v. Union of India.' },
    ],
    relatedCases: ['puttaswamy-2017-constitutional', 'maneka-gandhi-1978-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'maneka-gandhi-1978-constitutional',
    canonicalKey: 'maneka-gandhi-1978',
    slug: 'maneka-gandhi-v-union-of-india-1978',
    title: 'Maneka Gandhi v. Union of India',
    year: 1978,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1978) 1 SCC 248; AIR 1978 SC 597',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Transformed Article 21 by holding that "procedure established by law" must be fair, just, and reasonable, and established the interconnected "Golden Triangle" of Articles 14, 19, and 21.',
    background:
      'Maneka Gandhi received a passport under the Passports Act, 1967. In 1977, the government impounded her passport under Section 10(3)(c) of the Act, citing public interest, without initially providing reasons for the decision. She challenged the impounding as violating her Fundamental Rights.',
    legalIssues: [
      'Whether the right to travel abroad forms part of personal liberty under Article 21.',
      'Whether a procedure depriving personal liberty must be fair, just, and reasonable.',
      'How Articles 14, 19, and 21 interact when testing State action and statutory discretion.',
    ],
    petitionerArguments: [
      'Impounding the passport without providing reasons or a hearing violated natural justice and infringed Articles 14, 19, and 21.',
    ],
    respondentArguments: [
      'The Passports Act, 1967 authorised impounding in public interest, and any statutory procedure satisfied Article 21.',
    ],
    judgment:
      'The Supreme Court recognised that the right to travel abroad is part of personal liberty under Article 21. It held that any procedure depriving personal liberty must be fair, just, and reasonable, and not arbitrary. The Court established the interconnected relationship between Articles 14, 19, and 21, popularly known as the Golden Triangle.',
    legalPrinciples: [
      'Golden Triangle (Articles 14, 19, and 21)',
      'Fair, Just, and Reasonable Procedure (Substantive Due Process)',
      'Natural Justice and Right to Travel Abroad',
    ],
    constitutionalArticles: ['Article 14', 'Article 19', 'Article 21'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 19', 'Article 21'],
      },
      {
        name: 'Passports Act, 1967',
        provisions: ['Section 10(3)(c)', 'Section 10(5)'],
      },
    ],
    legalKeywords: [
      'Golden Triangle',
      'Article 14',
      'Article 19',
      'Article 21',
      'Natural Justice',
      'Personal Liberty',
      'Fair Procedure',
      'Fundamental Rights',
    ],
    constitutionalImpact:
      'Departed from A.K. Gopalan’s siloed reading of Fundamental Rights and introduced substantive due process standards under Article 21.',
    longTermImpact:
      'Became the bedrock for expanding implied Fundamental Rights including privacy, legal aid, speedy trial, and environmental protection.',
    timeline: [
      { year: '1977', event: 'Maneka Gandhi’s passport impounded under Section 10(3)(c) of the Passports Act, 1967.' },
      { year: '1978', event: 'Supreme Court establishes the Golden Triangle and fair, just, and reasonable procedure standard.' },
    ],
    relatedCases: ['puttaswamy-2017-constitutional', 'ep-royappa-1974-admin', 'dk-basu-1997-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'minerva-mills-1980-constitutional',
    canonicalKey: 'minerva-mills-1980',
    slug: 'minerva-mills-v-union-of-india-1980',
    title: 'Minerva Mills v. Union of India',
    year: 1980,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1980) 3 SCC 625; AIR 1980 SC 1789',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Struck down Sections 4 and 55 of the 42nd Amendment, holding that Parliament’s limited amending power and judicial review are part of the Basic Structure, alongside harmony between Fundamental Rights and Directive Principles.',
    background:
      'Minerva Mills was a textile company in Karnataka whose management was taken over by the government under legislation relating to sick textile undertakings. Petitioners challenged provisions of the 42nd Constitutional Amendment Act, 1976, which had expanded Parliament’s amending power to bar judicial scrutiny and subordinated Fundamental Rights broadly to Directive Principles.',
    legalIssues: [
      'Whether Sections 4 and 55 of the 42nd Constitutional Amendment violated the Basic Structure of the Constitution.',
      'How Fundamental Rights (Part III) and Directive Principles of State Policy (Part IV) relate constitutionally.',
    ],
    petitionerArguments: [
      'Eliminating judicial review of constitutional amendments under Article 368(4)-(5) and giving sweeping immunity under Article 31C destroyed the Basic Structure.',
    ],
    respondentArguments: [
      'The 42nd Amendment reflected parliamentary supremacy and prioritised Directive Principles of State Policy.',
    ],
    judgment:
      'The Supreme Court struck down Sections 4 and 55 of the 42nd Amendment. It held that Parliament’s amending power is limited and cannot be converted into unlimited power, that judicial review is part of the basic structure, and that harmony and balance between Fundamental Rights and Directive Principles must be maintained.',
    legalPrinciples: [
      'Limited Amending Power as Basic Structure',
      'Judicial Review as Basic Structure',
      'Harmony Between Fundamental Rights and Directive Principles',
    ],
    constitutionalArticles: ['Article 14', 'Article 19', 'Article 31C', 'Article 368(4)', 'Article 368(5)'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: [
          'Article 14',
          'Article 19',
          'Article 31C',
          'Article 368(4)',
          'Article 368(5)',
          'Sections 4 and 55 of the 42nd Constitutional Amendment Act, 1976',
        ],
      },
    ],
    legalKeywords: [
      'Basic Structure',
      'Judicial Review',
      '42nd Amendment',
      'Directive Principles',
      'Fundamental Rights',
      'Article 14',
      'Article 19',
    ],
    constitutionalImpact:
      'Prevented Parliament from removing constitutional limits on Article 368 and protected judicial review as an essential constitutional check.',
    longTermImpact:
      'Reaffirmed that Part III and Part IV together form the core of the Constitution and neither can destroy the other.',
    timeline: [
      { year: '1976', event: '42nd Constitutional Amendment enacted during the Emergency.' },
      { year: '1980', event: 'Supreme Court strikes down Sections 4 and 55 of the 42nd Amendment.' },
    ],
    relatedCases: ['kesavananda-bharati-1973-constitutional', 'ir-coelho-2007-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'indra-sawhney-1992-constitutional',
    canonicalKey: 'indra-sawhney-1992',
    slug: 'indra-sawhney-v-union-of-india-1992',
    title: 'Indra Sawhney v. Union of India',
    year: 1992,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '1992 Supp (3) SCC 217; AIR 1993 SC 477',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Upheld 27% reservation for Other Backward Classes in government employment while introducing the Creamy Layer exclusion and generally fixing a 50% ceiling on total reservations.',
    background:
      'The Mandal Commission (1979) recommended 27% reservation for Other Backward Classes in government employment. In 1990, the Central Government issued an Office Memorandum implementing the recommendation. The decision was challenged on grounds of violating equality and equal opportunity in public employment.',
    legalIssues: [
      'Whether the 27% reservation for OBCs under Article 16(4) was constitutionally valid.',
      'Whether advanced sections ("Creamy Layer") must be excluded from OBC reservation benefits.',
      'Whether total reservations are subject to a 50% ceiling and whether Article 16(4) covers promotions.',
    ],
    petitionerArguments: [
      'Caste-based identification and broad reservations violated equality under Articles 14 and 16(1) and impaired administrative efficiency under Article 335.',
    ],
    respondentArguments: [
      'Article 16(4) empowers the State to provide substantive equality for socially and educationally backward classes underrepresented in public services.',
    ],
    judgment:
      'The Supreme Court upheld 27% reservation for OBCs in government employment. It introduced the exclusion of the Creamy Layer, generally fixed a 50% ceiling on total reservations subject to exceptional circumstances, and held that Article 16(4) did not permit reservation in promotions under the law then applicable.',
    legalPrinciples: [
      'Creamy Layer Exclusion',
      '50% Ceiling on Reservations',
      'Substantive Equality under Articles 14 and 16(4)',
    ],
    constitutionalArticles: ['Article 14', 'Article 16(1)', 'Article 16(4)', 'Article 335'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 16(1)', 'Article 16(4)', 'Article 335'],
      },
    ],
    legalKeywords: [
      'Reservation',
      'Creamy Layer',
      'Mandal Commission',
      'Article 14',
      'Article 16',
      'Equality',
      'OBC',
    ],
    constitutionalImpact:
      'Defined the constitutional framework governing backward-class reservations, merit balance, and the creamy layer filter.',
    longTermImpact:
      'Remains the foundational authority on Article 16 equality jurisprudence and reservation ceilings.',
    timeline: [
      { year: '1979', event: 'Mandal Commission established to identify backward classes.' },
      { year: '1990', event: 'Central Government issues Office Memorandum for 27% OBC reservation.' },
      { year: '1992', event: 'Supreme Court upholds 27% OBC quota with Creamy Layer exclusion and 50% cap.' },
    ],
    relatedCases: ['ep-royappa-1974-admin', 'ir-coelho-2007-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'sr-bommai-1994-constitutional',
    canonicalKey: 'sr-bommai-1994',
    slug: 's-r-bommai-v-union-of-india-1994',
    title: 'S.R. Bommai v. Union of India',
    year: 1994,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1994) 3 SCC 1; AIR 1994 SC 1918',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Held that Presidential Proclamations under Article 356 imposing President’s Rule are subject to judicial review, mandated floor tests to prove legislative majority, and affirmed secularism and federalism as Basic Structure.',
    background:
      'S.R. Bommai was the Chief Minister of Karnataka when legislators withdrew support. Without testing the government’s majority on the floor of the Legislative Assembly, the Governor recommended dismissal and imposition of President’s Rule under Article 356, which the President enacted.',
    legalIssues: [
      'Whether the President’s power to dismiss State governments under Article 356 is subject to judicial review.',
      'How a government’s legislative majority should be tested.',
      'Whether secularism and federalism form part of the Basic Structure.',
    ],
    petitionerArguments: [
      'Dismissal without an assembly floor test was arbitrary and violated constitutional federalism.',
    ],
    respondentArguments: [
      'Presidential satisfaction under Article 356 was a political question largely immune from judicial review.',
    ],
    judgment:
      'The Supreme Court held that the President’s power under Article 356 is subject to judicial review. A government’s majority must ordinarily be tested through a floor test in the Legislative Assembly. Secularism and federalism were recognised as essential features of the basic structure, and misuse of Article 356 could be invalidated by courts.',
    legalPrinciples: [
      'Judicial Review of Article 356 (President’s Rule)',
      'Floor Test Requirement',
      'Federalism and Secularism as Basic Structure',
    ],
    constitutionalArticles: ['Article 14', 'Article 356', 'Preamble'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 356', 'Preamble'],
      },
    ],
    legalKeywords: [
      'Federalism',
      'Secularism',
      'Article 356',
      'President Rule',
      'Floor Test',
      'Basic Structure',
      'Judicial Review',
    ],
    constitutionalImpact:
      'Curbed arbitrary dismissals of elected State governments by the Union Executive.',
    longTermImpact:
      'Established floor tests as the constitutional norm across Indian parliamentary democracy.',
    timeline: [
      { year: '1989', event: 'Karnataka State government dismissed under Article 356 without a floor test.' },
      { year: '1994', event: 'Nine-judge Bench subjects Article 356 to judicial review and mandates floor tests.' },
    ],
    relatedCases: ['kesavananda-bharati-1973-constitutional', 'l-chandra-kumar-1997-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vishaka-1997-constitutional',
    canonicalKey: 'vishaka-1997',
    slug: 'vishaka-v-state-of-rajasthan-1997',
    title: 'Vishaka v. State of Rajasthan',
    year: 1997,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1997) 6 SCC 241; AIR 1997 SC 3011',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Held that workplace sexual harassment violates Fundamental Rights under Articles 14, 15, 19(1)(g), and 21, and laid down the binding Vishaka Guidelines until Parliament enacted legislation in 2013.',
    background:
      'Bhanwari Devi, a social worker in Rajasthan working to prevent child marriages under a government programme, was gang-raped while performing her duties. At the time, India had no specific statute addressing workplace sexual harassment. Women’s organisations including Vishaka petitioned the Supreme Court for enforceable safeguards.',
    legalIssues: [
      'Whether workplace sexual harassment violates women’s Fundamental Rights under Articles 14, 15, 19(1)(g), and 21.',
      'Whether the Supreme Court could issue binding guidelines under Article 32 drawing upon international conventions in the absence of domestic legislation.',
    ],
    petitionerArguments: [
      'Absence of statutory safeguards left working women vulnerable to harassment, infringing equality, dignity, and the right to practise any occupation safely.',
    ],
    respondentArguments: [
      'Existing penal provisions addressed criminal acts, while legislative policy fell within Parliament’s domain.',
    ],
    judgment:
      'The Supreme Court held that sexual harassment at the workplace violates women’s Fundamental Rights. Drawing on CEDAW and constitutional guarantees, it laid down the binding Vishaka Guidelines requiring employers to prevent and address sexual harassment and establish complaint mechanisms.',
    legalPrinciples: [
      'Workplace Equality and Gender Justice',
      'Vishaka Guidelines & Judicial Law-Making in Legislative Vacuum',
      'Application of International Conventions (CEDAW) to Fundamental Rights',
    ],
    constitutionalArticles: ['Article 14', 'Article 15', 'Article 19(1)(g)', 'Article 21', 'Article 32'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 15', 'Article 19(1)(g)', 'Article 21', 'Article 32'],
      },
      {
        name: 'International & Subsequent Legislation',
        provisions: [
          'CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women)',
          'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013',
        ],
      },
    ],
    legalKeywords: [
      'Vishaka Guidelines',
      'Sexual Harassment',
      'Gender Equality',
      'Article 14',
      'Article 15',
      'Article 19',
      'Article 21',
      'CEDAW',
      'Fundamental Rights',
    ],
    constitutionalImpact:
      'Demonstrated how international human rights treaties can be harmonised with Part III Fundamental Rights to fill legislative gaps.',
    longTermImpact:
      'Governed all Indian workplaces for 16 years until codified by the Sexual Harassment of Women at Workplace Act, 2013.',
    timeline: [
      { year: '1997', event: 'Supreme Court frames binding Vishaka Guidelines under Articles 14, 15, 19(1)(g), 21, and 32.' },
      { year: '2013', event: 'Parliament enacts the Sexual Harassment of Women at Workplace Act, 2013.' },
    ],
    relatedCases: ['maneka-gandhi-1978-constitutional', 'navtej-singh-johar-2018-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'l-chandra-kumar-1997-constitutional',
    canonicalKey: 'l-chandra-kumar-1997',
    slug: 'l-chandra-kumar-v-union-of-india-1997',
    title: 'L. Chandra Kumar v. Union of India',
    year: 1997,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1997) 3 SCC 261; AIR 1997 SC 1125',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Held that judicial review by High Courts and the Supreme Court under Articles 226/227 and 32 is part of the Basic Structure and cannot be completely excluded by tribunal provisions under Articles 323A and 323B.',
    background:
      'The 42nd Constitutional Amendment introduced Articles 323A and 323B for administrative and other tribunals, with clauses attempting to exclude High Court and Supreme Court jurisdiction over matters assigned to tribunals. Petitioners challenged the exclusion as violating the Basic Structure.',
    legalIssues: [
      'Whether Articles 323A(2)(d) and 323B(3)(d) excluding High Court writ jurisdiction under Articles 226/227 violated the Basic Structure.',
    ],
    petitionerArguments: [
      'Excluding High Court judicial review stripped citizens of an essential constitutional safeguard and undermined judicial independence.',
    ],
    respondentArguments: [
      'Tribunals offered specialised, speedy adjudication and direct appeal to the Supreme Court preserved judicial oversight.',
    ],
    judgment:
      'The Supreme Court held that judicial review under Articles 32 and 226/227 is part of the basic structure. The jurisdiction of High Courts and the Supreme Court cannot be completely excluded. Tribunals may function as supplementary bodies of first instance, but their decisions remain subject to scrutiny by Division Benches of jurisdictional High Courts.',
    legalPrinciples: [
      'Judicial Review under Articles 32, 226, and 227 as Basic Structure',
      'Tribunals as Supplementary Bodies Subject to High Court Scrutiny',
    ],
    constitutionalArticles: ['Article 32', 'Article 226', 'Article 227', 'Article 323A', 'Article 323B'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 32', 'Article 226', 'Article 227', 'Article 323A', 'Article 323B'],
      },
    ],
    legalKeywords: [
      'Judicial Review',
      'Basic Structure',
      'Tribunals',
      'Article 226',
      'Article 32',
      'High Court Jurisdiction',
    ],
    constitutionalImpact:
      'Preserved High Court supervisory writ jurisdiction over all statutory and constitutional tribunals across India.',
    longTermImpact:
      'Defines the structural relationship between specialised tribunals and constitutional courts today.',
    timeline: [
      { year: '1976', event: 'Articles 323A and 323B introduced by the 42nd Constitutional Amendment.' },
      { year: '1997', event: 'Seven-judge Bench declares High Court judicial review inviolable under the Basic Structure.' },
    ],
    relatedCases: ['kesavananda-bharati-1973-constitutional', 'sc-advocates-njac-2015-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ir-coelho-2007-constitutional',
    canonicalKey: 'ir-coelho-2007',
    slug: 'i-r-coelho-v-state-of-tamil-nadu-2007',
    title: 'I.R. Coelho v. State of Tamil Nadu',
    year: 2007,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2007) 2 SCC 1; AIR 2007 SC 861',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'A nine-judge Bench ruled that laws inserted into the Ninth Schedule after 24 April 1973 are not immune from judicial review and can be invalidated if they damage or destroy the Basic Structure.',
    background:
      'The Ninth Schedule was created by the First Amendment to shield land reform laws from Fundamental Rights challenges. Over time, numerous statutes—including the Tamil Nadu reservation law via the 76th Amendment—were added to the Ninth Schedule, raising the question of blanket immunity.',
    legalIssues: [
      'Whether laws placed in the Ninth Schedule after 24 April 1973 enjoy absolute immunity from judicial scrutiny under Article 31B.',
    ],
    petitionerArguments: [
      'Blanket immunity under Article 31B cannot be used to bypass Part III rights and destroy the Basic Structure.',
    ],
    respondentArguments: [
      'Article 31B expressly immunises Ninth Schedule enactments from Fundamental Rights challenges.',
    ],
    judgment:
      'The Supreme Court held that all laws inserted into the Ninth Schedule after 24 April 1973 (the date of Kesavananda Bharati) are subject to judicial review. If such laws damage or destroy the basic structure—tested through the Golden Triangle of Articles 14, 19, and 21—they can be declared unconstitutional.',
    legalPrinciples: [
      'Ninth Schedule Subject to Basic Structure Review',
      '24 April 1973 Cut-off Date',
      'Impact and Rights Test',
    ],
    constitutionalArticles: ['Article 13', 'Article 14', 'Article 19', 'Article 21', 'Article 31B', 'Article 368'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: [
          'Article 13',
          'Article 14',
          'Article 19',
          'Article 21',
          'Article 31B',
          'Article 368',
          'Ninth Schedule',
          '76th Constitutional Amendment',
        ],
      },
    ],
    legalKeywords: [
      'Ninth Schedule',
      'Basic Structure',
      'Judicial Review',
      'Article 31B',
      'Article 14',
      'Article 19',
      'Article 21',
    ],
    constitutionalImpact:
      'Closed the loophole that allowed Parliament to shield legislation from constitutional scrutiny via the Ninth Schedule.',
    longTermImpact:
      'Reinforced Kesavananda Bharati and Minerva Mills by subjecting every post-1973 Ninth Schedule law to Basic Structure review.',
    timeline: [
      { year: '1973', event: 'Kesavananda Bharati establishes the Basic Structure Doctrine on 24 April 1973.' },
      { year: '2007', event: 'Nine-judge Bench holds post-1973 Ninth Schedule laws are open to Basic Structure review.' },
    ],
    relatedCases: ['kesavananda-bharati-1973-constitutional', 'minerva-mills-1980-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'shreya-singhal-2015-constitutional',
    canonicalKey: 'shreya-singhal-2015',
    slug: 'shreya-singhal-v-union-of-india-2015',
    title: 'Shreya Singhal v. Union of India',
    year: 2015,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2015) 5 SCC 1; AIR 2015 SC 1523',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Struck down Section 66A of the Information Technology Act, 2000 in its entirety as vague, overbroad, and unconstitutional under Article 19(1)(a) free speech guarantees.',
    background:
      'Section 66A of the IT Act, 2000 criminalised sending electronic messages deemed offensive, annoying, or menacing. Following public outcry after arrests in Maharashtra over Facebook posts, Shreya Singhal challenged Section 66A as chilling online freedom of speech and expression.',
    legalIssues: [
      'Whether Section 66A of the Information Technology Act, 2000 violated Article 19(1)(a) and fell outside reasonable restrictions under Article 19(2).',
    ],
    petitionerArguments: [
      'Terms such as "grossly offensive" or "annoyance" were undefined, vague, and chilled legitimate online expression without nexus to Article 19(2).',
    ],
    respondentArguments: [
      'Online communication required special regulation to prevent abuse, and possibility of misuse alone does not invalidate a statute.',
    ],
    judgment:
      'The Supreme Court struck down Section 66A of the IT Act in its entirety. It held that the provision was vague and overbroad, violated Article 19(1)(a), and could not be saved under Article 19(2), distinguishing between discussion, advocacy, and incitement.',
    legalPrinciples: [
      'Freedom of Online Speech and Expression (Article 19(1)(a))',
      'Distinction Between Discussion, Advocacy, and Incitement',
      'Void for Vagueness and Overbreadth',
    ],
    constitutionalArticles: ['Article 19(1)(a)', 'Article 19(2)'],
    statutes: [
      {
        name: 'Information Technology Act, 2000',
        provisions: ['Section 66A'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 19(1)(a)', 'Article 19(2)'],
      },
    ],
    legalKeywords: [
      'Freedom of Speech',
      'Article 19',
      'Section 66A',
      'Online Speech',
      'Chilling Effect',
      'Overbreadth',
      'Fundamental Rights',
    ],
    constitutionalImpact:
      'Landmark affirmation of digital free speech rights and strict scrutiny of speech restrictions under Article 19(2).',
    longTermImpact:
      'Serves as the primary precedent protecting digital expression and intermediary safe-harbour principles in India.',
    timeline: [
      { year: '2012', event: 'Public controversy over arrests under Section 66A triggers constitutional challenge.' },
      { year: '2015', event: 'Supreme Court strikes down Section 66A IT Act as unconstitutional.' },
    ],
    relatedCases: ['maneka-gandhi-1978-constitutional', 'puttaswamy-2017-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'sc-advocates-njac-2015-constitutional',
    canonicalKey: 'sc-advocates-njac-2015',
    slug: 'supreme-court-advocates-on-record-association-v-union-of-india-njac-2015',
    title: 'Supreme Court Advocates-on-Record Association v. Union of India (NJAC Case)',
    year: 2015,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2015) 8 SCC 1; AIR 2016 SC 99',
    subject: 'Constitutional Law',
    judges: [],
    summary:
      'Struck down the 99th Constitutional Amendment and the NJAC Act, 2014, holding that judicial independence in appointments is an essential feature of the Basic Structure and restoring the collegium system.',
    background:
      'Parliament enacted the 99th Constitutional Amendment and the National Judicial Appointments Commission (NJAC) Act, 2014 to replace the judicial collegium system with a six-member commission including the Union Law Minister and two eminent persons. Petitioners challenged the framework as undermining judicial independence.',
    legalIssues: [
      'Whether the 99th Constitutional Amendment and the NJAC Act, 2014 compromised the independence of the judiciary and violated the Basic Structure.',
    ],
    petitionerArguments: [
      'Executive participation and veto powers within the NJAC diluted judicial primacy in appointments and threatened separation of powers.',
    ],
    respondentArguments: [
      'Parliament validly reformed judicial appointments to enhance transparency and democratic accountability.',
    ],
    judgment:
      'The Supreme Court struck down the 99th Constitutional Amendment and the NJAC Act, 2014. It held that judicial independence is an essential feature of the basic structure of the Constitution and restored the collegium system of judicial appointments.',
    legalPrinciples: [
      'Independence of the Judiciary as Basic Structure',
      'Primacy of Judiciary in Constitutional Appointments',
      'Separation of Powers',
    ],
    constitutionalArticles: ['Article 124(2)', 'Article 217', 'Article 124A', 'Article 124B', 'Article 124C'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 124(2)', 'Article 217', '99th Constitutional Amendment (Articles 124A–124C)'],
      },
      {
        name: 'National Judicial Appointments Commission Act, 2014',
        provisions: ['NJAC composition and procedure'],
      },
    ],
    legalKeywords: [
      'NJAC',
      'Judicial Independence',
      'Collegium System',
      'Basic Structure',
      '99th Amendment',
      'Separation of Powers',
    ],
    constitutionalImpact:
      'Invalidated a constitutional amendment passed with wide legislative backing to safeguard institutional independence of the judiciary.',
    longTermImpact:
      'Anchored ongoing institutional debates on judicial appointments and Memorandum of Procedure reforms.',
    timeline: [
      { year: '2014', event: 'Parliament passes 99th Constitutional Amendment and NJAC Act, 2014.' },
      { year: '2015', event: 'Constitution Bench strikes down NJAC and restores the collegium system.' },
    ],
    relatedCases: ['l-chandra-kumar-1997-constitutional', 'kesavananda-bharati-1973-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'puttaswamy-2017-constitutional',
    canonicalKey: 'puttaswamy-2017',
    slug: 'justice-k-s-puttaswamy-v-union-of-india-2017',
    title: 'Justice K.S. Puttaswamy (Retd.) v. Union of India',
    year: 2017,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2017) 10 SCC 1; AIR 2017 SC 4161',
    subject: 'Constitutional Law',
    judges: ['Justice D.Y. Chandrachud (Plurality Opinion)'],
    summary:
      'A nine-judge Constitution Bench unanimously recognised the Right to Privacy as an intrinsic Fundamental Right under Part III (Articles 14, 19, and 21) and overruled M.P. Sharma, Kharak Singh, and ADM Jabalpur.',
    background:
      'Justice K.S. Puttaswamy, a retired Karnataka High Court judge, challenged the Aadhaar scheme. During hearings, a fundamental question arose whether the Constitution protected privacy as a Fundamental Right, given conflicting earlier verdicts in M.P. Sharma (1954) and Kharak Singh (1962), leading to a nine-judge reference.',
    legalIssues: [
      'Whether the Right to Privacy is a constitutionally protected Fundamental Right under Part III of the Constitution.',
      'Whether earlier decisions in M.P. Sharma and Kharak Singh correctly stated the constitutional position on privacy.',
    ],
    petitionerArguments: [
      'Privacy is intrinsic to human dignity, bodily autonomy, and personal liberty under Article 21 and underpins freedoms in Part III.',
    ],
    respondentArguments: [
      'The Constitution’s framers did not enumerate an explicit right to privacy, and M.P. Sharma and Kharak Singh held it was not a guaranteed Fundamental Right.',
    ],
    judgment:
      'The nine-judge Bench unanimously recognised the Right to Privacy as a Fundamental Right under Part III of the Constitution, intrinsic to life, personal liberty, dignity, and individual autonomy under Articles 14, 19, and 21. It overruled earlier decisions denying constitutional protection to privacy (including ADM Jabalpur’s view on rights).',
    legalPrinciples: [
      'Right to Privacy as a Fundamental Right',
      'Human Dignity, Autonomy, and Informational Privacy',
      'Proportionality Standard for State Intrusion',
    ],
    constitutionalArticles: ['Article 14', 'Article 19', 'Article 21'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 19', 'Article 21'],
      },
    ],
    legalKeywords: [
      'Right to Privacy',
      'Privacy',
      'Dignity',
      'Autonomy',
      'Article 21',
      'Article 14',
      'Article 19',
      'Fundamental Rights',
      'Aadhaar',
      'Justice D.Y. Chandrachud',
    ],
    constitutionalImpact:
      'Established a unified constitutional basis for bodily, decisional, and informational privacy across Indian law.',
    longTermImpact:
      'Directly enabled Navtej Singh Johar (2018) and laid the foundation for India’s Digital Personal Data Protection framework.',
    timeline: [
      { year: '2012', event: 'Justice K.S. Puttaswamy challenges Aadhaar architecture.' },
      { year: '2017', event: 'Nine-judge Bench unanimously declares Right to Privacy a Fundamental Right.' },
    ],
    relatedCases: ['adm-jabalpur-1976-constitutional', 'navtej-singh-johar-2018-constitutional', 'maneka-gandhi-1978-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'navtej-singh-johar-2018-constitutional',
    canonicalKey: 'navtej-singh-johar-2018',
    slug: 'navtej-singh-johar-v-union-of-india-2018',
    title: 'Navtej Singh Johar v. Union of India',
    year: 2018,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2018) 10 SCC 1; AIR 2018 SC 4321',
    subject: 'Constitutional Law',
    judges: ['Justice D.Y. Chandrachud (Concurring Opinion)'],
    summary:
      'Partially struck down Section 377 of the Indian Penal Code, decriminalising consensual same-sex relations between adults on grounds of equality, dignity, privacy, and personal liberty.',
    background:
      'Section 377 IPC criminalised certain sexual acts termed "unnatural offences" and was used to criminalise consensual same-sex adult relationships. After the Delhi High Court read down Section 377 in Naz Foundation (2009) and the Supreme Court reversed it in Suresh Kumar Koushal (2013), petitioners approached the Supreme Court afresh.',
    legalIssues: [
      'Whether criminalising consensual sexual acts between adults of the same sex under Section 377 IPC violated Articles 14, 15, 19, and 21 of the Constitution.',
    ],
    petitionerArguments: [
      'Criminalisation violated equality, non-discrimination on grounds of sexual orientation, freedom of expression, privacy, and human dignity.',
    ],
    respondentArguments: [
      'The Union left the constitutional validity of Section 377 as applied to consensual adult acts to the wisdom of the Court, while defending retention against non-consensual acts.',
    ],
    judgment:
      'The Supreme Court partially struck down Section 377 of the IPC, decriminalising consensual sexual relations between adults of the same sex. It held that criminalisation violated equality, dignity, privacy, and personal liberty. Section 377 continued to apply to non-consensual sexual acts and sexual acts involving animals.',
    legalPrinciples: [
      'Constitutional Morality over Social Morality',
      'Decriminalisation of Consensual Adult Same-Sex Relations',
      'Equality, Dignity, and Privacy under Articles 14, 15, 19, and 21',
    ],
    constitutionalArticles: ['Article 14', 'Article 15', 'Article 19', 'Article 21'],
    statutes: [
      {
        name: 'Indian Penal Code, 1860',
        provisions: ['Section 377'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 14', 'Article 15', 'Article 19', 'Article 21'],
      },
    ],
    legalKeywords: [
      'Section 377',
      'Constitutional Morality',
      'Equality',
      'Dignity',
      'Right to Privacy',
      'Article 14',
      'Article 15',
      'Article 19',
      'Article 21',
      'Justice D.Y. Chandrachud',
    ],
    constitutionalImpact:
      'Overruled Suresh Kumar Koushal (2013) and placed constitutional morality and individual autonomy at the heart of Part III interpretation.',
    longTermImpact:
      'Marked a transformative milestone for LGBTQ+ equality and non-discrimination under Indian constitutional law.',
    timeline: [
      { year: '2009', event: 'Delhi High Court reads down Section 377 in Naz Foundation.' },
      { year: '2013', event: 'Supreme Court reverses Naz Foundation in Suresh Kumar Koushal.' },
      { year: '2018', event: 'Constitution Bench partially strikes down Section 377 for consensual adult acts.' },
    ],
    relatedCases: ['puttaswamy-2017-constitutional', 'vishaka-1997-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

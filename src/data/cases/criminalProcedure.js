/**
 * Code of Criminal Procedure (CrPC) — 15 Landmark Judgments
 * Source: notes1.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'Supreme Court eSCR', url: 'https://main.sci.gov.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const CRIMINAL_PROCEDURE_CASES = [
  {
    id: 'lalita-kumari-2013-crpc',
    canonicalKey: 'lalita-kumari-2013',
    slug: 'lalita-kumari-v-government-of-uttar-pradesh-2013',
    title: 'Lalita Kumari v. Government of Uttar Pradesh',
    year: 2013,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2014) 2 SCC 1; AIR 2014 SC 187',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Held that registration of an FIR under Section 154 CrPC is mandatory when information discloses the commission of a cognizable offence, permitting preliminary inquiry only in narrow categories.',
    background:
      'Lalita Kumari, a six-year-old girl, went missing from her home. Her father approached the police with information of kidnapping, but the police initially failed to register an FIR until senior police authorities intervened.',
    legalIssues: [
      'Whether police are bound to register an FIR immediately under Section 154 CrPC when information discloses a cognizable offence, or whether they can first hold a preliminary inquiry.',
    ],
    petitionerArguments: [
      'Section 154 CrPC uses mandatory language requiring prompt FIR registration whenever a cognizable offence is disclosed.',
    ],
    respondentArguments: [
      'Police require discretion to verify credibility of complaints through preliminary inquiry before recording an FIR.',
    ],
    judgment:
      'The Constitution Bench held that registration of an FIR is mandatory when information received discloses a cognizable offence. Police cannot refuse FIR registration merely to verify truth of allegations. A preliminary inquiry is permissible only in limited categories—such as matrimonial disputes, commercial offences, and medical negligence—solely to check whether a cognizable offence is disclosed.',
    legalPrinciples: [
      'Mandatory FIR Registration under Section 154 CrPC',
      'Strict Limits on Preliminary Inquiry',
      'Procedural Fairness under Article 21',
    ],
    constitutionalArticles: ['Article 21'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 154 CrPC', 'Section 156 CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 21'],
      },
    ],
    legalKeywords: ['FIR', 'Section 154 CrPC', 'Cognizable Offence', 'Preliminary Inquiry', 'Article 21'],
    constitutionalImpact:
      'Curbed arbitrary refusal by police stations to register criminal complaints involving cognizable offences.',
    longTermImpact:
      'Remains the governing procedural rule for FIR registration and time-bound preliminary inquiries.',
    timeline: [
      { year: '2013', event: 'Constitution Bench mandates FIR registration for cognizable offences.' },
    ],
    relatedCases: ['dk-basu-1997-crpc', 'joginder-kumar-1994-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'shah-bano-1985-crpc',
    canonicalKey: 'shah-bano-1985',
    slug: 'mohd-ahmed-khan-v-shah-bano-begum-1985-crpc',
    title: 'Mohd. Ahmed Khan v. Shah Bano Begum',
    year: 1985,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1985) 2 SCC 556; AIR 1985 SC 945',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Held that Section 125 CrPC is a secular maintenance remedy applicable to all citizens regardless of religion, and payment of mehr does not automatically defeat a divorced woman’s claim if she cannot maintain herself.',
    background:
      'After years of marriage, Mohd. Ahmed Khan divorced Shah Bano Begum through talaq and stopped providing maintenance. Shah Bano sought maintenance under Section 125 CrPC, which her husband resisted citing Muslim personal law and payment of mehr.',
    legalIssues: [
      'Whether a divorced Muslim woman unable to maintain herself can claim maintenance under Section 125 CrPC despite personal law defences and payment of mehr.',
    ],
    petitionerArguments: [
      'Under Muslim personal law, the husband’s liability ended after the iddat period and payment of mehr.',
    ],
    respondentArguments: [
      'Section 125 CrPC applies uniformly to prevent vagrancy and destitution regardless of religious personal law.',
    ],
    judgment:
      'The Supreme Court held that Section 125 CrPC is a secular provision applying to all citizens irrespective of religion. Payment of mehr does not automatically extinguish maintenance liability if the divorced woman is unable to maintain herself.',
    legalPrinciples: [
      'Secular Scope of Section 125 CrPC',
      'Prevention of Destitution Overriding Personal Law Defences',
      'Equality Before Law (Article 14)',
    ],
    constitutionalArticles: ['Article 14'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 125 CrPC', 'Section 127(3)(b) CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 14'],
      },
    ],
    legalKeywords: ['Maintenance', 'Section 125 CrPC', 'Mehr', 'Secular Remedy', 'Article 14', 'Shah Bano'],
    constitutionalImpact:
      'Affirmed that social welfare remedies in criminal procedure apply across communities under Article 14.',
    longTermImpact:
      'Led to the Muslim Women (Protection of Rights on Divorce) Act, 1986 and subsequent interpretations in Danial Latifi (2001); corresponds to Section 144 BNSS today.',
    timeline: [
      { year: '1985', event: 'Supreme Court affirms Section 125 CrPC maintenance rights for divorced Muslim women.' },
      { year: '1986', event: 'Parliament enacts the Muslim Women (Protection of Rights on Divorce) Act, 1986.' },
    ],
    relatedCases: ['chanmuniya-2010-crpc', 'rajnesh-neha-2021-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'dk-basu-1997-crpc',
    canonicalKey: 'dk-basu-1997',
    slug: 'd-k-basu-v-state-of-west-bengal-1997',
    title: 'D.K. Basu v. State of West Bengal',
    year: 1997,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1997) 1 SCC 416; AIR 1997 SC 610',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Laid down mandatory arrest and detention guidelines—including arrest memos, visible officer ID, family notification, and periodic medical checks—to prevent custodial torture and abuse under Articles 21 and 22.',
    background:
      'D.K. Basu, Executive Chairman of Legal Aid Services, West Bengal, wrote a letter to the Supreme Court highlighting rising incidents of custodial deaths and torture. The Court treated it as a public interest writ petition.',
    legalIssues: [
      'What procedural safeguards must police follow during arrest and detention to prevent custodial violence and protect Articles 21 and 22(1) rights?',
    ],
    petitionerArguments: [
      'Unchecked police powers during arrest and interrogation were enabling custodial torture and deaths in violation of Article 21.',
    ],
    respondentArguments: [
      'States acknowledged the need for discipline while noting operational challenges in criminal investigation.',
    ],
    judgment:
      'The Supreme Court issued mandatory guidelines governing every arrest and detention: visible identification of arresting officers, attested arrest memos signed by the arrestee, prompt notification to a relative or friend, periodic medical examination, proper custody records, and informing the arrestee of these rights.',
    legalPrinciples: [
      'Mandatory Arrest and Detention Safeguards',
      'Protection Against Custodial Torture under Article 21',
      'Right to Notification and Counsel under Article 22(1)',
    ],
    constitutionalArticles: ['Article 21', 'Article 22(1)'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 41 CrPC', 'Section 46 CrPC', 'Section 50 CrPC', 'Section 54 CrPC', 'Section 56 CrPC', 'Section 57 CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 21', 'Article 22(1)'],
      },
    ],
    legalKeywords: ['D.K. Basu', 'Custodial Torture', 'Arrest Memo', 'Article 21', 'Article 22(1)', 'Police Safeguards'],
    constitutionalImpact:
      'Transformed custodial human rights by establishing concrete, enforceable checks on police arrest procedures.',
    longTermImpact:
      'Largely codified into statutory amendments to the CrPC (such as Sections 41A–41D and 50A) and carried forward in modern procedure.',
    timeline: [
      { year: '1997', event: 'Supreme Court issues binding D.K. Basu arrest and custody guidelines.' },
    ],
    relatedCases: ['joginder-kumar-1994-crpc', 'nilabati-behera-1993-crpc', 'sheela-barse-1983-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'nilabati-behera-1993-crpc',
    canonicalKey: 'nilabati-behera-1993',
    slug: 'nilabati-behera-v-state-of-orissa-1993',
    title: 'Nilabati Behera v. State of Orissa',
    year: 1993,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1993) 2 SCC 746; AIR 1993 SC 1960',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Awarded public law compensation for custodial death under Article 21, holding that sovereign immunity is no defence against constitutional remedies under Articles 32 and 226.',
    background:
      'Nilabati Behera’s 22-year-old son was taken into police custody regarding a theft investigation, and his injured dead body was found on a railway track the next day. His mother wrote to the Supreme Court alleging custodial brutality.',
    legalIssues: [
      'Whether the State can be directed to pay monetary compensation in public law writ proceedings for custodial death violating Article 21, and whether sovereign immunity applies.',
    ],
    petitionerArguments: [
      'The victim died due to custodial violence while in State custody, entitling the family to constitutional compensation.',
    ],
    respondentArguments: [
      'The State denied custodial assault and invoked sovereign immunity against tortious liability.',
    ],
    judgment:
      'The Supreme Court held that the custodial death violated Article 21 and awarded ₹1.5 lakh compensation to the mother. It clarified that sovereign immunity cannot be pleaded as a defence in public law proceedings under Articles 32 or 226 for violation of Fundamental Rights.',
    legalPrinciples: [
      'Public Law Compensation for Fundamental Rights Violations',
      'Inapplicability of Sovereign Immunity under Articles 32 and 226',
    ],
    constitutionalArticles: ['Article 21', 'Article 32', 'Article 226'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 21', 'Article 32', 'Article 226'],
      },
    ],
    legalKeywords: ['Custodial Death', 'Constitutional Compensation', 'Sovereign Immunity', 'Article 21', 'Article 32'],
    constitutionalImpact:
      'Established constitutional tort compensation as an independent public law remedy distinct from private civil suits.',
    longTermImpact:
      'Frequently invoked across India to award compensation for custodial violence and unlawful State action.',
    timeline: [
      { year: '1993', event: 'Supreme Court awards compensation and bars sovereign immunity in Article 21 writ claims.' },
    ],
    relatedCases: ['dk-basu-1997-crpc', 'bhim-singh-1985-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'joginder-kumar-1994-crpc',
    canonicalKey: 'joginder-kumar-1994',
    slug: 'joginder-kumar-v-state-of-uttar-pradesh-1994',
    title: 'Joginder Kumar v. State of Uttar Pradesh',
    year: 1994,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1994) 4 SCC 260; AIR 1994 SC 1349',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Distinguished between the legal power to arrest and the justification for exercising it, holding that police cannot arrest routinely merely upon an allegation without reasonable necessity.',
    background:
      'Joginder Kumar, a young advocate, cooperated with police questioning but was detained at an undisclosed location without release, prompting concerns over arbitrary arrest.',
    legalIssues: [
      'Whether police may arrest an individual merely because they possess statutory power to arrest, without recording necessity or justification.',
    ],
    petitionerArguments: [
      'Unnecessary detention of a cooperating citizen violated Articles 21 and 22(1).',
    ],
    respondentArguments: [
      'Police acted within investigative powers under criminal procedure.',
    ],
    judgment:
      'The Supreme Court held that the power to arrest and the justification for arrest are distinct. Police must not make routine arrests merely because an offence is alleged; arrest must be justified by necessity. Arrested persons have the right to notify a friend or relative, and Magistrates must verify compliance.',
    legalPrinciples: [
      'Power to Arrest vs. Justification for Arrest',
      'Protection Against Arbitrary Arrest under Articles 21 and 22(1)',
    ],
    constitutionalArticles: ['Article 21', 'Article 22(1)'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 41 CrPC', 'Section 50 CrPC', 'Section 57 CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 21', 'Article 22(1)'],
      },
    ],
    legalKeywords: ['Arbitrary Arrest', 'Necessity of Arrest', 'Section 41 CrPC', 'Article 21', 'Article 22(1)'],
    constitutionalImpact:
      'Set the doctrinal foundation against routine and unnecessary arrests by police.',
    longTermImpact:
      'Directly influenced the 2008 CrPC amendments (Section 41 and 41A) and subsequent arrest-reform rulings.',
    timeline: [
      { year: '1994', event: 'Supreme Court distinguishes existence of power to arrest from justification to exercise it.' },
    ],
    relatedCases: ['dk-basu-1997-crpc', 'lalita-kumari-2013-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'sheela-barse-1983-crpc',
    canonicalKey: 'sheela-barse-1983',
    slug: 'sheela-barse-v-state-of-maharashtra-1983',
    title: 'Sheela Barse v. State of Maharashtra',
    year: 1983,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1983) 2 SCC 96; AIR 1983 SC 378',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Issued protective directions for arrested women—mandating separate lock-ups guarded by female personnel, interrogation in the presence of female officers, and access to free legal aid.',
    background:
      'Journalist Sheela Barse interviewed women prisoners in Bombay Central Jail who alleged custodial assault and torture. Her letter to the Supreme Court was treated as a writ petition.',
    legalIssues: [
      'What safeguards are required to protect women in police lock-ups and ensure access to legal representation under Articles 21, 22(1), and 39A?',
    ],
    petitionerArguments: [
      'Women detainees faced acute risk of custodial abuse and lacked timely legal assistance.',
    ],
    respondentArguments: [
      'State authorities undertook to implement prison and police reforms.',
    ],
    judgment:
      'The Supreme Court ordered that women accused must be housed in separate lock-ups guarded by female police personnel, interrogated only in the presence of female officers, and informed immediately of their right to legal aid under Article 39A.',
    legalPrinciples: [
      'Custodial Protections for Women Detainees',
      'Right to Free Legal Aid (Article 39A)',
    ],
    constitutionalArticles: ['Article 21', 'Article 22(1)', 'Article 39A'],
    statutes: [
      {
        name: 'Constitution of India',
        provisions: ['Article 21', 'Article 22(1)', 'Article 39A'],
      },
    ],
    legalKeywords: ['Women Prisoners', 'Free Legal Aid', 'Article 39A', 'Article 21', 'Custodial Safeguards'],
    constitutionalImpact:
      'Operationalised Article 39A legal aid duties and gender-sensitive custodial safeguards.',
    longTermImpact:
      'Shaped police manuals and statutory protections for arrested women across India.',
    timeline: [
      { year: '1983', event: 'Supreme Court mandates separate female-guarded lock-ups and legal aid access.' },
    ],
    relatedCases: ['dk-basu-1997-crpc', 'nilabati-behera-1993-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'gurbaksh-singh-sibbia-1980-crpc',
    canonicalKey: 'gurbaksh-singh-sibbia-1980',
    slug: 'gurbaksh-singh-sibbia-v-state-of-punjab-1980',
    title: 'Gurbaksh Singh Sibbia v. State of Punjab',
    year: 1980,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1980) 2 SCC 565; AIR 1980 SC 1632',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Constitution Bench clarified that Section 438 CrPC anticipatory bail is a wide discretionary safeguard for personal liberty and must not be narrowed by rigid judge-made preconditions.',
    background:
      'Former Punjab Minister Gurbaksh Singh Sibbia sought anticipatory bail under Section 438 CrPC amid corruption allegations. The High Court rejected the plea by laying down restrictive rules on anticipatory bail.',
    legalIssues: [
      'Whether courts can impose rigid, inflexible restrictions on the discretionary power to grant anticipatory bail under Section 438 CrPC.',
    ],
    petitionerArguments: [
      'Section 438 CrPC protects personal liberty under Article 21 against humiliating arrest and should be construed liberally.',
    ],
    respondentArguments: [
      'Anticipatory bail should be granted only in exceptional circumstances to avoid hampering police investigation.',
    ],
    judgment:
      'The Supreme Court held that anticipatory bail under Section 438 is a discretionary remedy available to any person with a reasonable apprehension of arrest. Courts must decide each application on its individual facts without imposing inflexible fetters, even in serious offences, balancing liberty with fair investigation.',
    legalPrinciples: [
      'Broad Discretionary Scope of Section 438 CrPC',
      'Reasonable Apprehension of Arrest',
      'Presumption of Innocence and Personal Liberty (Article 21)',
    ],
    constitutionalArticles: ['Article 21'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 438 CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 21'],
      },
    ],
    legalKeywords: ['Anticipatory Bail', 'Section 438 CrPC', 'Personal Liberty', 'Article 21', 'Bail Discretion'],
    constitutionalImpact:
      'Established the foundational liberty-oriented framework for pre-arrest bail in India.',
    longTermImpact:
      'Remains the leading Constitution Bench precedent governing anticipatory bail jurisprudence.',
    timeline: [
      { year: '1980', event: 'Constitution Bench rejects rigid restrictions on Section 438 anticipatory bail.' },
    ],
    relatedCases: ['joginder-kumar-1994-crpc', 'maneka-gandhi-1978-constitutional'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'anupam-kulkarni-1992-crpc',
    canonicalKey: 'anupam-kulkarni-1992',
    slug: 'cbi-v-anupam-j-kulkarni-1992',
    title: 'CBI v. Anupam J. Kulkarni',
    year: 1992,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1992) 3 SCC 141; AIR 1992 SC 1768',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Interpreted Section 167(2) CrPC as limiting police custody remand to the first 15 days from the initial remand order, permitting only judicial custody thereafter (flagged as referred for reconsideration in 2023).',
    background:
      'During an investigation into the kidnapping of diamond merchants, the CBI sought police custody of accused Anupam J. Kulkarni after the initial 15-day remand period had expired.',
    legalIssues: [
      'Whether an accused can be remanded to police custody under Section 167(2) CrPC after expiry of the first 15 days from initial production.',
    ],
    petitionerArguments: [
      'Investigating agencies should be permitted police custody within the total remand period if earlier custody could not be availed.',
    ],
    respondentArguments: [
      'Section 167(2) limits police custody strictly to the first 15 days to prevent prolonged custodial coercion.',
    ],
    judgment:
      'The Supreme Court held that under its interpretation of Section 167(2) CrPC, police custody could be authorised only during the first 15 days of remand; thereafter, only judicial custody could be ordered. Note: In 2023, this 15-day interpretation was referred to a larger Bench for reconsideration.',
    legalPrinciples: [
      'First 15-Day Limit on Police Custody under Section 167(2) CrPC',
      'Judicial Custody Safeguard (Subject to 2023 Reference)',
    ],
    constitutionalArticles: ['Article 22(2)'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 167(2) CrPC', 'Section 57 CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 22(2)'],
      },
    ],
    legalKeywords: ['Police Custody', 'Judicial Custody', 'Section 167(2) CrPC', 'Remand', 'Article 22(2)'],
    constitutionalImpact:
      'Framed remand practice under the CrPC for over three decades to curb prolonged police detention.',
    longTermImpact:
      'Remains historically foundational for remand jurisprudence, though the 15-day rule was referred to a larger Bench in 2023 and must be read alongside current BNSS provisions.',
    timeline: [
      { year: '1992', event: 'Supreme Court restricts police custody to the initial 15 days of remand.' },
      { year: '2023', event: '15-day police custody interpretation referred to a larger Bench for reconsideration.' },
    ],
    relatedCases: ['dk-basu-1997-crpc', 'joginder-kumar-1994-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'satya-pal-singh-2015-crpc',
    canonicalKey: 'satya-pal-singh-2015',
    slug: 'satya-pal-singh-v-state-of-madhya-pradesh-2015',
    title: 'Satya Pal Singh v. State of Madhya Pradesh',
    year: 2015,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2015) 15 SCC 613',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Clarified that a deceased victim’s legal heir falls within "victim" under Section 2(wa) CrPC and may appeal an acquittal under Section 372 proviso, subject to obtaining High Court leave under Section 378(3).',
    background:
      'Satya Pal Singh’s son was murdered and the accused were acquitted by the trial court. The victim’s father sought to appeal the acquittal before the High Court under the proviso to Section 372 CrPC.',
    legalIssues: [
      'Whether a deceased victim’s father qualifies as a "victim" under Section 2(wa) CrPC and whether High Court leave under Section 378(3) is needed for an appeal against acquittal.',
    ],
    petitionerArguments: [
      'As legal heir of the deceased, the father had an independent statutory right to appeal the acquittal under Section 372 proviso.',
    ],
    respondentArguments: [
      'Acquittal appeals before the High Court remain governed by leave requirements under Section 378(3).',
    ],
    judgment:
      'The Supreme Court held that a deceased victim’s legal heir falls within Section 2(wa) CrPC and enjoys a right to appeal under the proviso to Section 372. However, before appealing a trial court acquittal to the High Court, leave of the High Court under Section 378(3) is required.',
    legalPrinciples: [
      'Victim’s Right to Appeal against Acquittal',
      'Legal Heir within Section 2(wa) CrPC',
      'Requirement of High Court Leave under Section 378(3)',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 2(wa) CrPC', 'Section 372 CrPC (Proviso)', 'Section 378(3) CrPC'],
      },
    ],
    legalKeywords: ['Victim Appeal', 'Section 2(wa)', 'Section 372 CrPC', 'Acquittal Appeal', 'Section 378(3)'],
    constitutionalImpact:
      'Strengthened victim participation in appellate criminal justice while harmonising statutory appeal procedures.',
    longTermImpact:
      'Key precedent on victim standing and procedural prerequisites in acquittal appeals.',
    timeline: [
      { year: '2015', event: 'Supreme Court clarifies victim’s appeal under Section 372 proviso and leave under Section 378(3).' },
    ],
    relatedCases: ['manu-sharma-2010-crpc', 'manohar-singh-2015-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'madan-lal-2015-crpc',
    canonicalKey: 'madan-lal-2015',
    slug: 'state-of-madhya-pradesh-v-madan-lal-2015',
    title: 'State of Madhya Pradesh v. Madan Lal',
    year: 2015,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2015) 7 SCC 681',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Held that rape and attempted rape are grave offences against bodily integrity and dignity that cannot be settled, compounded, or reduced in gravity through a private compromise.',
    background:
      'The accused was convicted by the trial court for attempted rape of a seven-year-old girl. The High Court reduced the offence to Section 354 IPC and reduced the sentence citing a compromise between the accused and the victim’s parents.',
    legalIssues: [
      'Whether an offence of rape or attempted rape can be diluted or settled based on a compromise between the accused and the victim’s family.',
    ],
    petitionerArguments: [
      'The State argued that sexual offences against children are non-compoundable crimes against society and cannot be compromised.',
    ],
    respondentArguments: [
      'The accused sought leniency citing the family settlement accepted by the High Court.',
    ],
    judgment:
      'The Supreme Court disapproved of the High Court’s approach and remanded the matter. It held that rape and attempted rape are serious crimes against a woman’s or child’s dignity and bodily integrity, and cannot be treated as private disputes capable of compromise.',
    legalPrinciples: [
      'Prohibition on Compromise in Rape and Attempted Rape',
      'Non-Compoundable Offences under Section 320 CrPC',
      'Victim Dignity Cannot Be Compromised',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 320 CrPC'],
      },
      {
        name: 'Indian Penal Code, 1860',
        provisions: ['Section 376(2)(f) IPC', 'Section 511 IPC', 'Section 354 IPC'],
      },
    ],
    legalKeywords: ['Compounding of Offences', 'Section 320 CrPC', 'Attempted Rape', 'Victim Dignity', 'No Compromise'],
    constitutionalImpact:
      'Reaffirmed that courts must not validate mediated settlements in serious sexual offences.',
    longTermImpact:
      'Guides High Courts and trial courts against quashing or diluting sexual assault prosecutions based on compromise.',
    timeline: [
      { year: '2015', event: 'Supreme Court bars compromise-based dilution in rape and attempted rape cases.' },
    ],
    relatedCases: ['satya-pal-singh-2015-crpc', 'manohar-singh-2015-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'manu-sharma-2010-crpc',
    canonicalKey: 'manu-sharma-2010',
    slug: 'siddhartha-vashisht-manu-sharma-v-state-nct-of-delhi-2010',
    title: 'Siddhartha Vashisht @ Manu Sharma v. State (NCT of Delhi)',
    year: 2010,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2010) 6 SCC 1; AIR 2010 SC 2352',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Upheld conviction in the Jessica Lal murder case, holding that cryptic or vague phone calls alerting police to an incident do not automatically constitute an FIR under Section 154 CrPC, and affirmed appellate review of acquittals.',
    background:
      'Following the 1999 murder of Jessica Lal at a party in Delhi, brief telephone messages were made to police reporting firing. The defence argued that the earliest cryptic telephone call had to be treated as the FIR.',
    legalIssues: [
      'Whether a cryptic and unclear telephone message made immediately after an incident constitutes an FIR under Section 154 CrPC.',
      'What is the scope of an appellate court’s power to re-examine evidence in an appeal against acquittal?',
    ],
    petitionerArguments: [
      'Treating the later detailed statement as the FIR rendered it inadmissible under Section 162 CrPC.',
    ],
    respondentArguments: [
      'Vague calls intended only to bring police to the scene lack particulars of a cognizable offence and are not FIRs.',
    ],
    judgment:
      'The Supreme Court upheld Manu Sharma’s conviction. It held that a cryptic telephone message meant merely to alert police to reach the scene is not necessarily an FIR; a call becomes an FIR only if it conveys sufficiently clear information disclosing a cognizable offence. It also affirmed the appellate court’s power to reappraise evidence in acquittal appeals.',
    legalPrinciples: [
      'Cryptic Telephone Information vs. FIR under Section 154 CrPC',
      'Appellate Powers in Appeal Against Acquittal (Sections 378 & 386)',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 154 CrPC', 'Section 378 CrPC', 'Section 386 CrPC'],
      },
    ],
    legalKeywords: ['Jessica Lal Case', 'Manu Sharma', 'FIR', 'Section 154 CrPC', 'Cryptic Message', 'Appeal Against Acquittal'],
    constitutionalImpact:
      'Clarified evidentiary reliability and fairness standards for both defence and prosecution in high-profile trials.',
    longTermImpact:
      'Standard precedent cited on what qualifies as the First Information Report and appellate scrutiny of acquittals.',
    timeline: [
      { year: '1999', event: 'Murder of Jessica Lal in New Delhi.' },
      { year: '2010', event: 'Supreme Court upholds conviction and clarifies Section 154 FIR standards.' },
    ],
    relatedCases: ['lalita-kumari-2013-crpc', 'satya-pal-singh-2015-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'singhara-singh-1964-crpc',
    canonicalKey: 'singhara-singh-1964',
    slug: 'state-of-uttar-pradesh-v-singhara-singh-1964',
    title: 'State of Uttar Pradesh v. Singhara Singh',
    year: 1964,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1964 SC 358; (1964) 4 SCR 485',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Reaffirmed the Taylor v. Taylor principle that where a statute prescribes a specific manner of exercising a power—such as recording confessions under Section 164 CrPC—it must be done in that manner or not at all.',
    background:
      'A confession was recorded by a Magistrate who was not legally authorised under Section 164 of the old CrPC. The prosecution sought to prove the confession through the Magistrate’s oral testimony.',
    legalIssues: [
      'Whether a confession not recorded in compliance with Section 164 CrPC can be proved through the Magistrate’s oral evidence.',
    ],
    petitionerArguments: [
      'Oral testimony of the Magistrate should be admissible to prove what the accused voluntarily stated.',
    ],
    respondentArguments: [
      'Statutory safeguards governing confessions are mandatory and cannot be bypassed via oral evidence.',
    ],
    judgment:
      'The Supreme Court held that where a law prescribes a particular method for doing an act, that method must be followed and all other methods are excluded. A confession required to be recorded under Section 164 cannot be proved by oral testimony of a Magistrate, which was held inadmissible.',
    legalPrinciples: [
      'Strict Compliance with Statutory Procedure (Taylor v. Taylor Rule)',
      'Inadmissibility of Oral Proof for Irregular Section 164 Confessions',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1898 (Old CrPC)',
        provisions: ['Section 164 CrPC', 'Section 364 CrPC', 'Section 533 CrPC'],
      },
      {
        name: 'Indian Evidence Act, 1872',
        provisions: ['Section 74', 'Section 80'],
      },
    ],
    legalKeywords: ['Confession', 'Section 164 CrPC', 'Mandatory Procedure', 'Oral Evidence Inadmissible'],
    constitutionalImpact:
      'Embedded strict procedural compliance across both criminal law and administrative law whenever statutes prescribe a specific mode of action.',
    longTermImpact:
      'One of India’s most frequently cited authorities on mandatory statutory procedure.',
    timeline: [
      { year: '1964', event: 'Supreme Court excludes oral testimony to prove non-compliant Section 164 confessions.' },
    ],
    relatedCases: ['dk-basu-1997-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ashok-kumar-1991-crpc',
    canonicalKey: 'ashok-kumar-1991',
    slug: 'ashok-kumar-v-union-of-india-1991',
    title: 'Ashok Kumar v. Union of India',
    year: 1991,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1991) 3 SCC 498; AIR 1991 SC 1791',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Upheld the constitutional validity of Section 433A CrPC mandating at least 14 years of actual imprisonment for specified life convicts, while clarifying it does not curtail constitutional clemency under Articles 72 and 161.',
    background:
      'Petitioners challenged Section 433A CrPC, which barred statutory remission before completion of 14 years’ actual imprisonment for certain life convicts, contending it interfered with executive clemency powers.',
    legalIssues: [
      'Whether Section 433A CrPC is constitutionally valid and whether it affects the clemency powers of the President (Article 72) and Governor (Article 161).',
    ],
    petitionerArguments: [
      'Restricting premature release before 14 years infringed executive remission powers and life convicts’ rights.',
    ],
    respondentArguments: [
      'Parliament validly regulated statutory remission under the CrPC without touching constitutional powers under Articles 72 and 161.',
    ],
    judgment:
      'The Supreme Court upheld Section 433A CrPC, clarifying that while it restricts statutory powers of remission under Sections 432 and 433 CrPC, it does not affect the independent constitutional powers of the President and Governors under Articles 72 and 161.',
    legalPrinciples: [
      'Validity of 14-Year Minimum Imprisonment under Section 433A CrPC',
      'Distinction Between Statutory Remission and Constitutional Clemency (Articles 72 & 161)',
    ],
    constitutionalArticles: ['Article 72', 'Article 161'],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 433A CrPC', 'Section 432 CrPC', 'Section 433 CrPC'],
      },
      {
        name: 'Constitution of India',
        provisions: ['Article 72', 'Article 161'],
      },
    ],
    legalKeywords: ['Remission', 'Section 433A CrPC', 'Life Imprisonment', 'Article 72', 'Article 161', 'Clemency'],
    constitutionalImpact:
      'Preserved the constitutional separation between statutory sentencing policy and sovereign pardoning powers.',
    longTermImpact:
      'Standard authority distinguishing statutory remission from constitutional clemency.',
    timeline: [
      { year: '1991', event: 'Supreme Court upholds Section 433A CrPC and distinguishes Articles 72 and 161.' },
    ],
    relatedCases: ['manohar-singh-2015-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'manohar-singh-2015-crpc',
    canonicalKey: 'manohar-singh-2015',
    slug: 'manohar-singh-v-state-of-rajasthan-2015',
    title: 'Manohar Singh v. State of Rajasthan',
    year: 2015,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2015) 3 SCC 449',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Held that criminal courts have a mandatory duty to apply their mind to victim compensation under Section 357 CrPC and explain Section 357A State Victim Compensation Schemes.',
    background:
      'Manohar Singh was injured in an assault arising out of a land possession dispute. After the High Court acquitted some accused and granted probation for the remaining offence, Manohar Singh appealed regarding failure to address victim compensation.',
    legalIssues: [
      'Whether criminal courts are under a duty to consider awarding victim compensation under Sections 357 and 357A CrPC in every criminal case.',
    ],
    petitionerArguments: [
      'Courts cannot overlook financial and personal injury suffered by victims when sentencing or granting probation.',
    ],
    respondentArguments: [
      'Compensation orders are discretionary depending on trial outcomes.',
    ],
    judgment:
      'The Supreme Court emphasised that victim compensation is integral to criminal justice. The power under Section 357 CrPC is coupled with a duty to consider compensation in every case, and Section 357A provides State-funded victim compensation where fine-based compensation is inadequate.',
    legalPrinciples: [
      'Mandatory Duty to Consider Victim Compensation (Section 357 CrPC)',
      'Rehabilitative Victim Compensation Schemes (Section 357A CrPC)',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 357 CrPC', 'Section 357A CrPC', 'Section 357B CrPC'],
      },
    ],
    legalKeywords: ['Victim Compensation', 'Section 357 CrPC', 'Section 357A', 'Rehabilitation'],
    constitutionalImpact:
      'Shifted criminal adjudication toward victim-centric restorative justice.',
    longTermImpact:
      'Reinforced mandatory judicial reasoning on compensation across trial and appellate courts.',
    timeline: [
      { year: '2015', event: 'Supreme Court mandates judicial consideration of victim compensation under Section 357.' },
    ],
    relatedCases: ['satya-pal-singh-2015-crpc', 'madan-lal-2015-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'chanmuniya-2010-crpc',
    canonicalKey: 'chanmuniya-2010',
    slug: 'chanmuniya-v-virendra-kumar-singh-kushwaha-2010',
    title: 'Chanmuniya v. Virendra Kumar Singh Kushwaha',
    year: 2010,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2011) 1 SCC 141; AIR 2011 SC 315',
    subject: 'Code of Criminal Procedure (CrPC)',
    judges: [],
    summary:
      'Favoured a broad social-justice interpretation of "wife" under Section 125 CrPC for long-term relationships resembling marriage, while referring the authoritative question to a larger Bench.',
    background:
      'After her husband’s death, Chanmuniya allegedly married his younger brother through customary rituals and cohabited as husband and wife. When he later stopped maintaining her, she sought maintenance under Section 125 CrPC, which he opposed disputing marriage validity.',
    legalIssues: [
      'Whether a woman in a long-term relationship in the nature of marriage can claim maintenance under Section 125 CrPC when strict validity of marriage is disputed.',
    ],
    petitionerArguments: [
      'Long cohabitation and customary ceremonies entitled her to protection against destitution under Section 125 CrPC.',
    ],
    respondentArguments: [
      'Strict proof of legally valid marriage under personal law is required to qualify as a "wife".',
    ],
    judgment:
      'The Supreme Court favoured a broad and beneficial construction of "wife" under Section 125 CrPC so a man cannot enjoy a marriage-like relationship while evading maintenance, and referred the specific legal questions to a larger Bench (cautioning against assuming every live-in relationship automatically grants Section 125 maintenance).',
    legalPrinciples: [
      'Beneficial Interpretation of "Wife" under Section 125 CrPC',
      'Prevention of Destitution in Marriage-like Cohabitation (Referred to Larger Bench)',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Code of Criminal Procedure, 1973',
        provisions: ['Section 125 CrPC'],
      },
      {
        name: 'Related Family Statutes',
        provisions: ['Section 7, Hindu Marriage Act, 1955', 'Protection of Women from Domestic Violence Act, 2005'],
      },
    ],
    legalKeywords: ['Section 125 CrPC', 'Maintenance', 'Domestic Violence Act', 'Cohabitation', 'Wife Definition'],
    constitutionalImpact:
      'Highlighted the intersection between secular maintenance provisions and relationships in the nature of marriage.',
    longTermImpact:
      'Frequently cited alongside Domestic Violence Act, 2005 jurisprudence on maintenance rights.',
    timeline: [
      { year: '2010', event: 'Supreme Court favours broad construction of Section 125 CrPC and refers questions to larger Bench.' },
    ],
    relatedCases: ['shah-bano-1985-crpc', 'rajnesh-neha-2021-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

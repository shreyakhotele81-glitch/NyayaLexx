/**
 * Public International Law — 6 Landmark Judgments
 * Source: notes2.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'International Court of Justice (ICJ)', url: 'https://www.icj-cij.org/' },
  { label: 'United Nations Treaty Collection', url: 'https://treaties.un.org/' },
];

export const INTERNATIONAL_LAW_CASES = [
  {
    id: 'ss-lotus-1927-pil',
    canonicalKey: 'ss-lotus-1927',
    slug: 's-s-lotus-france-v-turkey-1927',
    title: 'S.S. Lotus (France v. Turkey)',
    year: 1927,
    date: '',
    court: 'Permanent Court of International Justice (PCIJ)',
    origin: 'International Court Decision (PCIJ)',
    citation: 'PCIJ 1927 (Ser. A, No. 10)',
    subject: 'Public International Law',
    judges: [],
    summary:
      'Articulated the classic "Lotus Principle"—restrictions on State sovereignty cannot be presumed, and a State may exercise jurisdiction unless a prohibitive rule of international law exists (later modified for high-seas collisions by UNCLOS Article 97).',
    background:
      'French mail steamer Lotus collided on the high seas with Turkish collier Boz-Kourt, sinking it and killing eight Turkish nationals. Upon docking in Constantinople, Turkey prosecuted French watch officer Lieutenant Demons. France objected to Turkish jurisdiction.',
    legalIssues: [
      'Did Turkey violate international law by exercising criminal jurisdiction over a foreign national for a high-seas collision aboard a foreign vessel?',
    ],
    petitionerArguments: ['France argued only the flag State (France) could prosecute crew for high-seas navigation incidents.'],
    respondentArguments: ['Turkey argued no rule of international law prohibited exercising jurisdiction when effects were felt on the Turkish ship.'],
    judgment:
      'By the President’s casting vote, the PCIJ held Turkey had not violated international law: restrictions on State independence cannot be presumed, and effects on the Turkish vessel assimilated to Turkish territory. (The flag-State collision rule was later reversed by Article 11 of the 1958 High Seas Convention and Article 97 UNCLOS.)',
    legalPrinciples: ['The Lotus Principle (What Is Not Prohibited Is Permitted)', 'Objective Territorial / Effects Jurisdiction', 'Reversed on Collisions by Article 97 UNCLOS'],
    constitutionalArticles: [],
    statutes: [
      { name: 'International Treaties', provisions: ['Special Agreement France–Turkey (1926)', 'Lausanne Convention (1923) Article 15', 'Article 97 UNCLOS'] },
    ],
    legalKeywords: ['Lotus Principle', 'State Jurisdiction', 'High Seas', 'PCIJ', 'UNCLOS Article 97', 'Extraterritorial Jurisdiction'],
    constitutionalImpact: 'Foundational Public International Law ruling on sovereignty and prescriptive/adjudicative jurisdiction.',
    longTermImpact: 'Remains the starting point for international jurisdictional debates, alongside UNCLOS Article 97.',
    timeline: [
      { year: '1927', event: 'PCIJ delivers the Lotus judgment.' },
      { year: '1982', event: 'UNCLOS Article 97 codifies exclusive flag/nationality penal jurisdiction in high-seas collisions.' },
    ],
    relatedCases: ['corfu-channel-1949-pil', 'nicaragua-v-usa-1986-pil'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'corfu-channel-1949-pil',
    canonicalKey: 'corfu-channel-1949',
    slug: 'corfu-channel-case-uk-v-albania-1949',
    title: 'Corfu Channel Case (UK v. Albania)',
    year: 1949,
    date: '',
    court: 'International Court of Justice (ICJ)',
    origin: 'International Court Decision (ICJ)',
    citation: 'ICJ 1949 (ICJ Reports 1949, p. 4)',
    subject: 'Public International Law',
    judges: [],
    summary:
      'First contentious ICJ decision: held Albania responsible for mine explosions based on knowledge and "elementary considerations of humanity", upheld innocent passage of warships through international straits, and condemned UK’s unilateral minesweeping.',
    background:
      'In 1946, British warships transiting the Corfu Channel struck mines in Albanian waters, killing 44 sailors. The UK later swept mines unilaterally (Operation Retail) without Albanian consent.',
    legalIssues: [
      'Was Albania responsible for the mine explosions, and did the UK violate Albanian sovereignty by warship passage and unilateral minesweeping?',
    ],
    petitionerArguments: ['UK asserted right of innocent passage through international straits and Albanian knowledge/duty to warn.'],
    respondentArguments: ['Albania denied laying mines and challenged Operation Retail as violating territorial sovereignty.'],
    judgment:
      'The ICJ held Albania internationally responsible because it must have known of the minelaying and failed to warn ships—every State must not knowingly allow its territory to be used contrary to others’ rights. It upheld innocent passage of warships through international straits, but held UK’s Operation Retail violated Albanian sovereignty.',
    legalPrinciples: ['State Responsibility Based on Knowledge', 'Elementary Considerations of Humanity', 'Innocent Passage in International Straits', 'Prohibition of Unilateral Self-Help'],
    constitutionalArticles: [],
    statutes: [
      { name: 'International Law Instruments', provisions: ['Article 36 ICJ Statute', 'Article 2(4) UN Charter', 'Hague Convention VIII (1907)', 'Articles 37–38 UNCLOS'] },
    ],
    legalKeywords: ['Corfu Channel', 'ICJ', 'State Responsibility', 'Innocent Passage', 'International Straits', 'Article 2(4) UN Charter'],
    constitutionalImpact: 'Landmark ICJ judgment on circumstantial evidence, straits transit, and non-intervention.',
    longTermImpact: 'Shaped UNCLOS Articles 37–38 on transit passage and State responsibility law.',
    timeline: [{ year: '1949', event: 'ICJ issues landmark judgment in its first contentious case.' }],
    relatedCases: ['nicaragua-v-usa-1986-pil', 'anglo-norwegian-fisheries-1951-pil'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'anglo-norwegian-fisheries-1951-pil',
    canonicalKey: 'anglo-norwegian-fisheries-1951',
    slug: 'anglo-norwegian-fisheries-case-uk-v-norway-1951',
    title: 'Anglo-Norwegian Fisheries Case (UK v. Norway)',
    year: 1951,
    date: '',
    court: 'International Court of Justice (ICJ)',
    origin: 'International Court Decision (ICJ)',
    citation: 'ICJ 1951 (ICJ Reports 1951, p. 116)',
    subject: 'Public International Law',
    judges: [],
    summary:
      'Upheld Norway’s straight-baseline delimitation along its deeply indented coast and gave early recognition to the "persistent objector" doctrine in customary international law.',
    background:
      'A 1935 Norwegian Royal Decree delimited Norway’s fisheries zone using straight baselines connecting outer islands (skjaergaard). The UK argued baselines had to follow the low-water mark.',
    legalIssues: [
      'Was Norway’s straight-baseline method of delimiting its territorial sea consistent with customary international law?',
    ],
    petitionerArguments: ['UK claimed international law required low-water mark baselines and strict bay closing limits.'],
    respondentArguments: ['Unique coastal geography and consistent unchallenged practice since 1869 justified straight baselines.'],
    judgment:
      'The ICJ upheld Norway’s straight-baseline system (10–2), noting coastal geography, consistent State practice, and general international acquiescence—and recognising the "persistent objector" doctrine.',
    legalPrinciples: ['Straight Baselines in Maritime Delimitation', 'Persistent Objector Doctrine in Customary International Law'],
    constitutionalArticles: [],
    statutes: [
      { name: 'Law of the Sea & Custom', provisions: ['Norwegian Royal Decree (1935)', 'Articles 3–4 1958 Territorial Sea Convention', 'Article 7 UNCLOS', 'Article 38(1)(b) ICJ Statute'] },
    ],
    legalKeywords: ['Straight Baselines', 'Persistent Objector', 'Customary International Law', 'UNCLOS Article 7', 'ICJ'],
    constitutionalImpact: 'Directly codified into Article 7 UNCLOS.',
    longTermImpact: 'Key authority in maritime boundary law and customary norm formation.',
    timeline: [{ year: '1951', event: 'ICJ upholds Norwegian straight baselines and persistent objector doctrine.' }],
    relatedCases: ['north-sea-continental-shelf-1969-pil', 'corfu-channel-1949-pil'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'north-sea-continental-shelf-1969-pil',
    canonicalKey: 'north-sea-continental-shelf-1969',
    slug: 'north-sea-continental-shelf-cases-1969',
    title: 'North Sea Continental Shelf Cases (Germany v. Denmark; Germany v. Netherlands)',
    year: 1969,
    date: '',
    court: 'International Court of Justice (ICJ)',
    origin: 'International Court Decision (ICJ)',
    citation: 'ICJ 1969 (ICJ Reports 1969, p. 3)',
    subject: 'Public International Law',
    judges: [],
    summary:
      'Classic ICJ authority defining the two elements of customary international law—extensive/virtually uniform State practice plus opinio juris—and introducing equitable principles and natural prolongation in continental shelf delimitation.',
    background:
      'Germany, Denmark, and the Netherlands disputed North Sea continental shelf boundaries. Denmark and the Netherlands invoked the equidistance rule in Article 6 of the 1958 Geneva Convention, which Germany had signed but not ratified.',
    legalIssues: [
      'Was Germany bound by equidistance under treaty or customary international law?',
    ],
    petitionerArguments: ['Germany argued concave coastlines made rigid equidistance inequitable and it never ratified the treaty.'],
    respondentArguments: ['Denmark and the Netherlands contended Article 6 reflected or crystallised customary international law.'],
    judgment:
      'The ICJ held Germany was not bound by Article 6 either by treaty or custom. A treaty provision generates custom only if fundamentally norm-creating, backed by extensive virtually uniform State practice and opinio juris; delimitation had to proceed by agreement on equitable principles.',
    legalPrinciples: ['Two Elements of Customary International Law (State Practice + Opinio Juris)', 'Equitable Principles & Natural Prolongation'],
    constitutionalArticles: [],
    statutes: [
      { name: 'ICJ & Maritime Law', provisions: ['Article 38(1)(b) ICJ Statute', 'Article 6 1958 Continental Shelf Convention', 'Articles 74 & 83 UNCLOS'] },
    ],
    legalKeywords: ['Opinio Juris', 'State Practice', 'Customary International Law', 'Continental Shelf', 'Equitable Principles', 'ICJ'],
    constitutionalImpact: 'Cornerstone authority on Article 38(1)(b) ICJ Statute.',
    longTermImpact: 'Universally cited in international law for establishing customary rules.',
    timeline: [{ year: '1969', event: 'ICJ defines opinio juris and State practice requirements for custom.' }],
    relatedCases: ['anglo-norwegian-fisheries-1951-pil', 'nicaragua-v-usa-1986-pil'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'nicaragua-v-usa-1986-pil',
    canonicalKey: 'nicaragua-v-usa-1986',
    slug: 'military-and-paramilitary-activities-nicaragua-v-usa-1986',
    title: 'Military and Paramilitary Activities in and against Nicaragua (Nicaragua v. USA)',
    year: 1986,
    date: '',
    court: 'International Court of Justice (ICJ)',
    origin: 'International Court Decision (ICJ)',
    citation: 'ICJ 1986 (ICJ Reports 1986, p. 14)',
    subject: 'Public International Law',
    judges: [],
    summary:
      'Held that prohibitions on use of force and non-intervention exist as independent customary international law, defined collective self-defence limits, and set the "effective control" test for State attribution of non-State actors.',
    background:
      'Nicaragua alleged the US trained, armed, and directed Contra rebels, mined Nicaraguan harbours, and attacked ports. The US invoked collective self-defence and withdrew from merits proceedings.',
    legalIssues: [
      'Did US actions violate customary prohibitions on use of force and non-intervention, and were they justified as collective self-defence?',
    ],
    petitionerArguments: ['Harbour mining and arming/financing Contras breached international law and State sovereignty.'],
    respondentArguments: ['US claimed collective self-defence of El Salvador and challenged ICJ jurisdiction.'],
    judgment:
      'The ICJ upheld jurisdiction and ruled for Nicaragua: customary prohibitions on force and non-intervention subsist independently of the UN Charter; collective self-defence requires an armed attack, victim request, necessity, and proportionality; and US attribution for all Contra acts failed absent "effective control".',
    legalPrinciples: ['Prohibition of Use of Force & Non-Intervention as Custom', 'Effective Control Test for Attribution', 'Limits of Collective Self-Defence'],
    constitutionalArticles: [],
    statutes: [
      { name: 'UN Charter & ICJ', provisions: ['Article 2(4) UN Charter', 'Article 51 UN Charter', 'Article 36(2) ICJ Statute', 'Friendly Relations Declaration (1970)'] },
    ],
    legalKeywords: ['Use of Force', 'Non-Intervention', 'Effective Control', 'Self-Defence', 'Article 2(4)', 'Article 51', 'ICJ'],
    constitutionalImpact: 'Landmark ICJ judgment on jus ad bellum, custom-treaty coexistence, and State attribution.',
    longTermImpact: 'Central precedent in international humanitarian and use-of-force law.',
    timeline: [{ year: '1986', event: 'ICJ rules on use of force, non-intervention, and effective control.' }],
    relatedCases: ['corfu-channel-1949-pil', 'north-sea-continental-shelf-1969-pil'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'barcelona-traction-1970-pil',
    canonicalKey: 'barcelona-traction-1970',
    slug: 'barcelona-traction-light-and-power-co-ltd-1970',
    title: 'Barcelona Traction, Light and Power Co. Ltd. (Belgium v. Spain)',
    year: 1970,
    date: '',
    court: 'International Court of Justice (ICJ)',
    origin: 'International Court Decision (ICJ)',
    citation: 'ICJ 1970 (ICJ Reports 1970, p. 3)',
    subject: 'Public International Law',
    judges: [],
    summary:
      'Established the corporate nationality rule in diplomatic protection—only the State of incorporation may ordinarily espouse a company’s claim—and famously distinguished obligations erga omnes owed to the international community as a whole.',
    background:
      'Barcelona Traction, incorporated in Canada with predominantly Belgian shareholders, operated utilities in Spain and was declared bankrupt by Spanish courts. After Canada stopped pursuing the claim, Belgium sued Spain.',
    legalIssues: [
      'Can a State exercise diplomatic protection on behalf of its nationals who are shareholders in a company incorporated in a third State?',
    ],
    petitionerArguments: ['Belgium argued massive economic harm fell upon Belgian shareholders when Canada ceased protecting the company.'],
    respondentArguments: ['Only the State of incorporation (Canada) possessed standing to espouse the corporate claim.'],
    judgment:
      'The ICJ held Belgium lacked jus standi: diplomatic protection of a corporation belongs to its State of incorporation (save narrow exceptions). Crucially, the Court articulated obligations erga omnes owed to the international community as a whole (e.g., outlawing aggression, genocide, slavery, racial discrimination).',
    legalPrinciples: ['Corporate Nationality Rule in Diplomatic Protection', 'Obligations Erga Omnes'],
    constitutionalArticles: [],
    statutes: [
      { name: 'ICJ & ILC Instruments', provisions: ['Articles 34–38 ICJ Statute', 'ILC Articles on Diplomatic Protection (2006)', 'ILC Articles on State Responsibility (2001)'] },
    ],
    legalKeywords: ['Erga Omnes', 'Diplomatic Protection', 'Barcelona Traction', 'Corporate Nationality', 'Jus Cogens', 'ICJ'],
    constitutionalImpact: 'Birthplace of the erga omnes doctrine in modern international law.',
    longTermImpact: 'Influenced jus cogens norms and Articles 40–41 of the ILC Articles on State Responsibility.',
    timeline: [{ year: '1970', event: 'ICJ articulates corporate diplomatic protection rule and obligations erga omnes.' }],
    relatedCases: ['north-sea-continental-shelf-1969-pil'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

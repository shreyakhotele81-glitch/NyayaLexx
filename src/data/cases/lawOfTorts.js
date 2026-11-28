/**
 * Law of Torts — 10 Landmark Judgments
 * Source: notes1.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const LAW_OF_TORTS_CASES = [
  {
    id: 'donoghue-v-stevenson-1932-torts',
    canonicalKey: 'donoghue-v-stevenson-1932',
    slug: 'donoghue-v-stevenson-1932-torts',
    title: 'Donoghue v. Stevenson',
    year: 1932,
    date: '26 May 1932',
    court: 'House of Lords (UK)',
    origin: 'Foreign Precedent (House of Lords)',
    citation: '[1932] AC 562',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Established the modern tort of negligence and the Neighbour Principle, holding that manufacturers owe a duty of care to ultimate consumers even without a direct contract.',
    background:
      'Mrs. Donoghue drank ginger beer bought by a friend from an opaque bottle containing the decomposed remains of a snail, causing shock and gastroenteritis. Having no contract with the manufacturer Stevenson, she sued in negligence.',
    legalIssues: [
      'Whether a manufacturer owes a legal duty of care to an ultimate consumer despite the absence of privity of contract.',
    ],
    petitionerArguments: [
      'A manufacturer placing sealed goods into the market owes reasonable care to prevent foreseeable harm to consumers.',
    ],
    respondentArguments: [
      'Absence of a contract barred any duty of care in negligence.',
    ],
    judgment:
      'The House of Lords held the manufacturer liable and formulated the Neighbour Principle: one must take reasonable care to avoid acts or omissions reasonably foreseeable to injure neighbours closely and directly affected.',
    legalPrinciples: [
      'Negligence and Duty of Care',
      'The Neighbour Principle',
      'Manufacturer Liability Independent of Contract',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Common Law Tort Principles',
        provisions: ['Negligence', 'Duty of Care', 'Neighbour Principle'],
      },
    ],
    legalKeywords: ['Negligence', 'Neighbour Principle', 'Duty of Care', 'Product Liability', 'Foreign Precedent'],
    constitutionalImpact: 'Not an Indian constitutional case; foundational common-law tort authority adopted in Indian tort jurisprudence.',
    longTermImpact:
      'Forms the universal foundation of negligence law and consumer product liability across common-law jurisdictions.',
    timeline: [
      { year: '1928', event: 'Mrs. Donoghue consumes ginger beer in Paisley café.' },
      { year: '1932', event: 'House of Lords establishes the Neighbour Principle.' },
    ],
    relatedCases: ['rylands-v-fletcher-1868-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'rylands-v-fletcher-1868-torts',
    canonicalKey: 'rylands-v-fletcher-1868',
    slug: 'rylands-v-fletcher-1868',
    title: 'Rylands v. Fletcher',
    year: 1868,
    date: '',
    court: 'House of Lords (UK)',
    origin: 'Foreign Precedent (House of Lords)',
    citation: '(1868) LR 3 HL 330',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Established the rule of Strict Liability for escape of dangerous substances brought onto land during non-natural use, subject to recognised defences such as Act of God and third-party acts.',
    background:
      'Mill owners constructed a reservoir on their land without sealing abandoned mine shafts underneath. Water escaped and flooded the plaintiff’s adjacent coal mine despite no personal negligence by the defendants.',
    legalIssues: [
      'Whether a landowner who brings a dangerous substance onto land for non-natural use is liable without negligence if it escapes and causes foreseeable harm.',
    ],
    petitionerArguments: [
      'Storing vast quantities of water created an extraordinary hazard whose escape caused direct property damage.',
    ],
    respondentArguments: [
      'Defendants hired competent contractors and were unaware of the old shafts, so they were not negligent.',
    ],
    judgment:
      'The House of Lords held the defendants strictly liable. A person who brings something dangerous onto land for non-natural use keeps it at their peril and is liable for foreseeable damage upon escape, subject to defences (Act of God, plaintiff consent/fault, third-party act, statutory authority).',
    legalPrinciples: [
      'Rule of Strict Liability',
      'Non-Natural Use of Land and Escape',
      'Recognised Exceptions to Strict Liability',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Common Law Tort Principles',
        provisions: ['Strict Liability', 'Non-Natural Use of Land'],
      },
    ],
    legalKeywords: ['Strict Liability', 'Rylands v Fletcher', 'Non-Natural Use', 'Escape', 'Foreign Precedent'],
    constitutionalImpact: 'Foreign precedent later contrasted by the Indian Supreme Court when forging Absolute Liability without exceptions.',
    longTermImpact:
      'Directly contrasted in M.C. Mehta v. Union of India (Oleum Gas Leak Case), where India created Absolute Liability.',
    timeline: [
      { year: '1868', event: 'House of Lords establishes Strict Liability rule.' },
      { year: '1987', event: 'Supreme Court of India departs from Rylands exceptions in Oleum Gas Leak Case.' },
    ],
    relatedCases: ['mc-mehta-oleum-1987-company', 'mc-mehta-oleum-1987-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'gloucester-grammar-school-1410-torts',
    canonicalKey: 'gloucester-grammar-school-1410',
    slug: 'gloucester-grammar-school-case-1410',
    title: 'Gloucester Grammar School Case',
    year: 1410,
    date: '',
    court: 'Court of Common Pleas (England)',
    origin: 'Foreign Precedent (English Common Law)',
    citation: 'Y.B. 11 Hen. IV, 47, pl. 21',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Classic illustration of Damnum Sine Injuria: actual financial loss caused by lawful competition without infringement of a legal right is not actionable in tort.',
    background:
      'A teacher left Gloucester Grammar School and opened a rival school nearby charging lower fees, drawing away students and causing financial loss to the original school.',
    legalIssues: [
      'Whether financial damage resulting from lawful business competition gives rise to a tort claim.',
    ],
    petitionerArguments: [
      'Opening a nearby school intentionally diverted pupils and caused severe pecuniary loss.',
    ],
    respondentArguments: [
      'The defendant exercised a lawful liberty to teach and compete fairly.',
    ],
    judgment:
      'The Court held the defendant not liable because no legal right had been violated—financial harm without legal injury (damnum sine injuria) is not actionable.',
    legalPrinciples: ['Damnum Sine Injuria (Damage Without Legal Injury)'],
    constitutionalArticles: [],
    statutes: [{ name: 'Common Law Tort Principles', provisions: ['Damnum Sine Injuria'] }],
    legalKeywords: ['Damnum Sine Injuria', 'Lawful Competition', 'No Legal Injury', 'Foreign Precedent'],
    constitutionalImpact: 'Historical common-law maxim applied across Indian tort law.',
    longTermImpact: 'Paired universally with Ashby v. White to distinguish damnum sine injuria from injuria sine damnum.',
    timeline: [{ year: '1410', event: 'Court establishes damnum sine injuria principle.' }],
    relatedCases: ['ashby-v-white-1703-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vaughan-v-taff-vale-1858-torts',
    canonicalKey: 'vaughan-v-taff-vale-1858',
    slug: 'vaughan-v-taff-vale-railway-company-1858',
    title: 'Vaughan v. Taff Vale Railway Company',
    year: 1858,
    date: '',
    court: 'Court of Exchequer Chamber (England)',
    origin: 'Foreign Precedent (English Common Law)',
    citation: '(1858) 5 H & N 665; 157 ER 1351',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Established the Defence of Statutory Authority: no tort liability arises for incidental harm caused by an activity expressly authorised by statute when performed without negligence.',
    background:
      'Sparks from locomotives operated by the railway company ignited fires in the plaintiff’s adjacent woodland despite the company taking all reasonable precautions.',
    legalIssues: [
      'Whether a statutory operator exercising authorised powers without negligence is liable for unavoidable incidental harm.',
    ],
    petitionerArguments: [
      'Escaping sparks repeatedly damaged the plaintiff’s woodland.',
    ],
    respondentArguments: [
      'Parliament authorised locomotive operations, and all reasonable precautions were taken.',
    ],
    judgment:
      'The final decision held the railway company not liable because it acted under statutory authority without negligence.',
    legalPrinciples: ['Defence of Statutory Authority (Absent Negligence)'],
    constitutionalArticles: [],
    statutes: [{ name: 'Common Law Tort Principles', provisions: ['Statutory Authority Defence'] }],
    legalKeywords: ['Statutory Authority', 'General Defences', 'Negligence', 'Foreign Precedent'],
    constitutionalImpact: 'Classic common-law tort defence authority.',
    longTermImpact: 'Governs statutory authority immunity limits in public infrastructure operations.',
    timeline: [{ year: '1858', event: 'Exchequer Chamber upholds statutory authority defence where care was taken.' }],
    relatedCases: ['rylands-v-fletcher-1868-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'kasturi-lal-1965-torts',
    canonicalKey: 'kasturi-lal-1965',
    slug: 'kasturi-lal-ralia-ram-v-state-of-uttar-pradesh-1965',
    title: 'Kasturi Lal Ralia Ram v. State of Uttar Pradesh',
    year: 1965,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1965 SC 1039; (1965) 1 SCR 375',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Held that the State was immune from tortious liability for loss of seized gold caused by police negligence because arrest, search, and seizure were sovereign functions.',
    background:
      'Police in Meerut arrested Kasturi Lal on suspicion and seized gold and silver, storing them in the malkhana. A police employee misappropriated the gold and fled to Pakistan. Kasturi Lal sued the State for compensation.',
    legalIssues: [
      'Whether the State is vicariously liable in tort for negligence of police officers acting in the exercise of sovereign statutory powers.',
    ],
    petitionerArguments: [
      'Police negligence in safeguarding seized property made the State vicariously liable to compensate the owner.',
    ],
    respondentArguments: [
      'Arrest, search, and custody of seized property are sovereign powers of the State attracting sovereign immunity.',
    ],
    judgment:
      'The Supreme Court held the State was not liable because the police were exercising sovereign powers, marking the historical zenith of sovereign immunity in Indian tort law.',
    legalPrinciples: [
      'Sovereign Immunity in Tort for Sovereign Functions',
      'Distinction Between Sovereign and Non-Sovereign Functions',
    ],
    constitutionalArticles: [],
    statutes: [{ name: 'Constitution of India / Tort Law', provisions: ['Article 300 (Sovereign Immunity context)'] }],
    legalKeywords: ['Sovereign Immunity', 'Vicarious Liability of State', 'Police Negligence', 'Sovereign Functions'],
    constitutionalImpact: 'Defined traditional State tort immunity, later narrowed dramatically in constitutional Fundamental Rights claims.',
    longTermImpact:
      'Subsequent rulings (such as Nilabati Behera and Bhim Singh) restricted sovereign immunity so it never bars public law compensation for Article 21 violations.',
    timeline: [{ year: '1965', event: 'Supreme Court upholds sovereign immunity for police seizure negligence.' }],
    relatedCases: ['ram-ghulam-1949-torts', 'bhim-singh-1985-torts', 'nilabati-behera-1993-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'bhim-singh-1985-torts',
    canonicalKey: 'bhim-singh-1985',
    slug: 'bhim-singh-v-state-of-jammu-and-kashmir-1985',
    title: 'Bhim Singh v. State of Jammu and Kashmir',
    year: 1985,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1985) 4 SCC 677; AIR 1986 SC 494',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Applied Injuria Sine Damnum and constitutional tort compensation, awarding ₹50,000 to an MLA who was mala fide arrested and prevented from attending an Assembly session.',
    background:
      'MLA Bhim Singh was arrested en route to an Assembly session and deliberately prevented from attending or being timely produced before a Magistrate. Though later released on bail, the session and voting had ended.',
    legalIssues: [
      'Whether mala fide arrest and unlawful detention violating personal liberty entitle the victim to exemplary compensation under Article 21 despite no pecuniary loss.',
    ],
    petitionerArguments: [
      'Malicious detention violated constitutional liberty and legislative participation rights.',
    ],
    respondentArguments: [
      'Arrest followed registration of an FIR.',
    ],
    judgment:
      'The Supreme Court held the arrest and detention illegal and mala fide, awarding ₹50,000 compensation for violation of constitutional rights under Articles 20 and 21 (injuria sine damnum).',
    legalPrinciples: [
      'Injuria Sine Damnum (Legal Injury Without Financial Loss)',
      'False Imprisonment and Exemplary Constitutional Compensation',
    ],
    constitutionalArticles: ['Article 20', 'Article 21'],
    statutes: [
      { name: 'Constitution of India', provisions: ['Article 20', 'Article 21'] },
      { name: 'Old Code of Criminal Procedure', provisions: ['Section 56', 'Section 76'] },
    ],
    legalKeywords: ['Injuria Sine Damnum', 'False Imprisonment', 'Constitutional Tort', 'Compensation', 'Article 21'],
    constitutionalImpact: 'Strengthened monetary compensation as a remedy for arbitrary arrest and false imprisonment.',
    longTermImpact:
      'Bridged common-law injuria sine damnum with Indian public law compensation remedies.',
    timeline: [{ year: '1985', event: 'Supreme Court awards ₹50,000 for mala fide unlawful detention of MLA.' }],
    relatedCases: ['ashby-v-white-1703-torts', 'nilabati-behera-1993-crpc', 'kasturi-lal-1965-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ashby-v-white-1703-torts',
    canonicalKey: 'ashby-v-white-1703',
    slug: 'ashby-v-white-1703',
    title: 'Ashby v. White',
    year: 1703,
    date: '',
    court: 'House of Lords / King’s Bench (England)',
    origin: 'Foreign Precedent (English Common Law)',
    citation: '(1703) 2 Ld Raym 938; 92 ER 126',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Foundational authority for Injuria Sine Damnum: wrongful denial of a citizen’s legal right to vote is actionable even though the preferred candidate won and no financial loss occurred.',
    background:
      'Returning officer White wrongfully refused eligible voter Ashby from casting his ballot in a parliamentary election. White argued Ashby suffered no actual damage because his preferred candidate still won.',
    legalIssues: [
      'Whether violation of a legal right without pecuniary loss gives rise to an actionable claim in tort.',
    ],
    petitionerArguments: [
      'Where there is a legal right, there must be a legal remedy (ubi jus ibi remedium).',
    ],
    respondentArguments: [
      'No financial or electoral loss resulted because the candidate won regardless.',
    ],
    judgment:
      'The court ruled for Ashby, holding that infringement of a legal right itself imports damage and entitles the injured party to a remedy (injuria sine damnum).',
    legalPrinciples: ['Injuria Sine Damnum', 'Ubi Jus Ibi Remedium'],
    constitutionalArticles: [],
    statutes: [{ name: 'Common Law Tort Principles', provisions: ['Injuria Sine Damnum'] }],
    legalKeywords: ['Injuria Sine Damnum', 'Voting Right', 'Ubi Jus Ibi Remedium', 'Foreign Precedent'],
    constitutionalImpact: 'Classic common-law origin of injuria sine damnum applied in Indian decisions such as Bhim Singh.',
    longTermImpact: 'Remains the foremost authority on actionability of legal-right violations.',
    timeline: [{ year: '1703', event: 'Establishes injuria sine damnum for wrongful denial of voting right.' }],
    relatedCases: ['bhim-singh-1985-torts', 'gloucester-grammar-school-1410-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'hall-v-brooklands-1933-torts',
    canonicalKey: 'hall-v-brooklands-1933',
    slug: 'hall-v-brooklands-auto-racing-club-1933',
    title: 'Hall v. Brooklands Auto Racing Club',
    year: 1933,
    date: '',
    court: 'Court of Appeal (England & Wales)',
    origin: 'Foreign Precedent (English Court of Appeal)',
    citation: '[1933] 1 KB 205',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Illustrated Volenti Non Fit Injuria: spectators attending a motor race implicitly accept the ordinary inherent risks of the sport when organisers maintain reasonable safety precautions.',
    background:
      'During a motor race at Brooklands, two cars collided and one crashed through railings into spectators. An injured spectator sued the club for insufficient safety measures.',
    legalIssues: [
      'Whether a spectator at a sporting event voluntarily assumes the inherent risks of the activity (volenti non fit injuria).',
    ],
    petitionerArguments: [
      'Organisers failed to protect spectators adequately against high-speed racing hazards.',
    ],
    respondentArguments: [
      'Reasonable railings were provided, the crash was extraordinary, and spectators assumed inherent sporting risks.',
    ],
    judgment:
      'The Court of Appeal held the club not liable. Spectators consented to the ordinary inherent risks of motor racing, and the accident was not reasonably foreseeable given the safety arrangements.',
    legalPrinciples: ['Volenti Non Fit Injuria (Voluntary Assumption of Risk)'],
    constitutionalArticles: [],
    statutes: [{ name: 'Common Law Tort Principles', provisions: ['Volenti Non Fit Injuria'] }],
    legalKeywords: ['Volenti Non Fit Injuria', 'Assumption of Risk', 'General Defences', 'Foreign Precedent'],
    constitutionalImpact: 'Standard common-law precedent on consent and assumption of inherent risk.',
    longTermImpact: 'Frequently cited in Indian tort law regarding sports and recreational event liability.',
    timeline: [{ year: '1933', event: 'Court of Appeal applies volenti non fit injuria to racing spectators.' }],
    relatedCases: ['vaughan-v-taff-vale-1858-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ram-baj-singh-1981-torts',
    canonicalKey: 'ram-baj-singh-1981',
    slug: 'dr-ram-baj-singh-v-babulal-1981',
    title: 'Dr. Ram Baj Singh v. Babulal',
    year: 1981,
    date: '',
    court: 'Allahabad High Court',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1982 All 285',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Held that heavy dust from a brick-grinding machine entering a doctor’s consulting chamber constituted actionable private nuisance by substantially interfering with property enjoyment.',
    background:
      'A medical practitioner challenged his neighbour’s installation of a brick-grinding machine that emitted heavy dust into his consulting chamber, harming his medical practice and patients.',
    legalIssues: [
      'Whether industrial dust causing substantial inconvenience to a neighbouring medical practice constitutes actionable private nuisance.',
    ],
    petitionerArguments: [
      'Dust pollution caused unhealthy conditions and substantial interference with clinical practice.',
    ],
    respondentArguments: [
      'Operating the machine on one’s own land was lawful.',
    ],
    judgment:
      'The Allahabad High Court held the defendant liable for private nuisance, distinguishing actionable substantial interference from minor everyday annoyance.',
    legalPrinciples: ['Private Nuisance', 'Substantial Interference with Enjoyment of Property'],
    constitutionalArticles: [],
    statutes: [{ name: 'Indian Tort Law Principles', provisions: ['Private Nuisance'] }],
    legalKeywords: ['Private Nuisance', 'Substantial Interference', 'Property Enjoyment', 'Allahabad High Court'],
    constitutionalImpact: 'Leading Indian tort precedent on private nuisance and health hazards.',
    longTermImpact: 'Cited widely in Indian nuisance and environmental neighbour disputes.',
    timeline: [{ year: '1981', event: 'Allahabad High Court holds brick-grinding dust constitutes private nuisance.' }],
    relatedCases: ['rylands-v-fletcher-1868-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ram-ghulam-1949-torts',
    canonicalKey: 'ram-ghulam-1949',
    slug: 'ram-ghulam-v-state-of-uttar-pradesh-1949',
    title: 'Ram Ghulam v. State of Uttar Pradesh',
    year: 1949,
    date: '',
    court: 'Allahabad High Court',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1950 All 206',
    subject: 'Law of Torts',
    judges: [],
    summary:
      'Historical application of sovereign immunity holding the State not liable as bailee or in tort for ornaments stolen from a police malkhana following statutory seizure.',
    background:
      'Stolen ornaments recovered by police under statutory powers were stored in a government malkhana and subsequently stolen again. The owner sought recovery or compensation from the State.',
    legalIssues: [
      'Whether the State is liable as a bailee or in tort for property lost from police custody after statutory seizure.',
    ],
    petitionerArguments: [
      'Negligence of government employees caused the loss of recovered ornaments.',
    ],
    respondentArguments: [
      'There was no bailment contract and police acted in exercise of sovereign statutory powers.',
    ],
    judgment:
      'The Allahabad High Court held the State not liable, finding no bailment relationship and applying the sovereign functions defence.',
    legalPrinciples: ['Historical Scope of Sovereign Immunity', 'No Contractual Bailment Upon Statutory Seizure'],
    constitutionalArticles: [],
    statutes: [{ name: 'Indian Tort Law Principles', provisions: ['Sovereign Immunity'] }],
    legalKeywords: ['Sovereign Immunity', 'Bailment', 'Malkhana', 'Allahabad High Court'],
    constitutionalImpact: 'Early pre-Kasturi Lal authority on State immunity.',
    longTermImpact: 'Illustrates the historical trajectory later examined in Kasturi Lal (1965) and modern public law.',
    timeline: [{ year: '1949', event: 'Allahabad High Court applies sovereign immunity to malkhana theft.' }],
    relatedCases: ['kasturi-lal-1965-torts'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

/**
 * Company Law — 14 Landmark Judgments
 * Source: notes1.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'India Code (Companies Act, 2013)', url: 'https://www.indiacode.nic.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const COMPANY_LAW_CASES = [
  {
    id: 'salomon-v-salomon-1897-company',
    canonicalKey: 'salomon-v-salomon-1897',
    slug: 'salomon-v-salomon-co-ltd-1897-company',
    title: 'Salomon v. Salomon & Co. Ltd.',
    year: 1897,
    date: '',
    court: 'House of Lords (UK)',
    origin: 'Foreign Precedent (House of Lords)',
    citation: '[1897] AC 22',
    subject: 'Company Law',
    judges: [],
    summary:
      'Cornerstone of modern corporate law establishing that upon valid incorporation, a company acquires a separate legal personality distinct from its shareholders and promoters.',
    background:
      'Aron Salomon incorporated his sole leather business as Salomon & Co. Ltd., holding nearly all shares with six family members holding one share each, and held secured debentures. Upon liquidation, the liquidator contended the company was merely Salomon’s alias.',
    legalIssues: [
      'Whether a duly incorporated one-man/family company is a separate legal person distinct from its controlling shareholder, entitling him to rank as a secured creditor.',
    ],
    petitionerArguments: [
      'The company was validly incorporated under statute and constituted a distinct corporate entity.',
    ],
    respondentArguments: [
      'The company was a mere agent or sham for Salomon personally, barring his secured claim ahead of unsecured creditors.',
    ],
    judgment:
      'The House of Lords held that once legally incorporated, a company is an independent legal entity separate from its members; Salomon was entitled to enforce his debentures as a secured creditor.',
    legalPrinciples: ['Separate Legal Personality', 'Limited Liability', 'Corporate Veil'],
    constitutionalArticles: [],
    statutes: [{ name: 'Companies Act, 2013 (India)', provisions: ['Section 9 (Effect of registration)'] }],
    legalKeywords: ['Separate Legal Personality', 'Salomon', 'Corporate Veil', 'Limited Liability', 'Foreign Precedent'],
    constitutionalImpact: 'Foundational common-law principle reflected in Section 9 of India’s Companies Act, 2013.',
    longTermImpact: 'Underpins all modern corporate structuring, limited liability, and corporate veil exceptions.',
    timeline: [{ year: '1897', event: 'House of Lords establishes separate corporate personality.' }],
    relatedCases: ['lee-v-lees-air-farming-1961-company', 'dinshaw-maneckjee-petit-1927-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'lee-v-lees-air-farming-1961-company',
    canonicalKey: 'lee-v-lees-air-farming-1961',
    slug: 'lee-v-lees-air-farming-ltd-1961',
    title: "Lee v. Lee's Air Farming Ltd.",
    year: 1961,
    date: '',
    court: 'Privy Council',
    origin: 'Foreign Precedent (Privy Council)',
    citation: '[1961] 1 All ER 425 (PC); [1961] AC 12',
    subject: 'Company Law',
    judges: [],
    summary:
      'Confirmed that because a company is a separate legal person, a controlling shareholder and managing director can simultaneously enter into a valid employment contract with the company.',
    background:
      'Mr. Lee owned almost all shares of Lee’s Air Farming Ltd., served as managing director, and worked as its chief pilot. After dying in a flying accident, his widow claimed workers’ compensation, which was opposed on the ground he could not be both employer and employee.',
    legalIssues: [
      'Whether a controlling shareholder-director can validly act in a dual capacity as an employee of the incorporated company.',
    ],
    petitionerArguments: [
      'The company was a distinct legal person capable of contracting with Mr. Lee as pilot.',
    ],
    respondentArguments: [
      'Mr. Lee exercised total control over the company and could not employ himself.',
    ],
    judgment:
      'The Privy Council held the company was a separate legal entity; therefore Mr. Lee could act in two distinct legal capacities—as managing director and as employee—entitling his widow to compensation.',
    legalPrinciples: ['Separate Legal Personality and Dual Capacity', 'Contract Between Company and Controlling Shareholder'],
    constitutionalArticles: [],
    statutes: [{ name: 'Company Law Principles', provisions: ['Separate Legal Personality'] }],
    legalKeywords: ['Dual Capacity', 'Separate Legal Personality', 'Workers Compensation', 'Foreign Precedent'],
    constitutionalImpact: 'Reinforces Salomon’s separate-entity principle.',
    longTermImpact: 'Frequently cited in employment, director-employee, and one-person company disputes.',
    timeline: [{ year: '1961', event: 'Privy Council recognises dual capacity of shareholder-director and employee.' }],
    relatedCases: ['salomon-v-salomon-1897-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'state-trading-corp-1963-company',
    canonicalKey: 'state-trading-corp-1963',
    slug: 'state-trading-corporation-of-india-ltd-v-commercial-tax-officer-1963',
    title: 'State Trading Corporation of India Ltd. v. Commercial Tax Officer',
    year: 1963,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1963 SC 1811; (1964) 4 SCR 99',
    subject: 'Company Law',
    judges: [],
    summary:
      'Held that an incorporated company is a legal person but NOT a "citizen" under the Constitution, and therefore cannot claim Fundamental Rights reserved exclusively for citizens under Article 19.',
    background:
      'State Trading Corporation challenged sales tax proceedings under Article 32 claiming violation of Article 19(1)(f) and 19(1)(g), contending that because its shareholders were Indian citizens, the company held citizenship rights.',
    legalIssues: [
      'Whether a company incorporated under Indian law is a "citizen" entitled to enforce Fundamental Rights under Article 19.',
    ],
    petitionerArguments: [
      'A company owned by Indian citizens should enjoy citizen rights under Article 19.',
    ],
    respondentArguments: [
      'Citizenship under the Constitution and Citizenship Act belongs only to natural persons, not corporations.',
    ],
    judgment:
      'The Supreme Court held that a company is a legal person, not a citizen, and cannot claim Article 19 Fundamental Rights in its own right (noting Article 19(1)(f) was later omitted by the 44th Amendment).',
    legalPrinciples: ['A Company Is a Legal Person, Not a Citizen', 'Scope of Article 19 Citizen Rights'],
    constitutionalArticles: ['Article 19(1)(f)', 'Article 19(1)(g)', 'Article 32'],
    statutes: [{ name: 'Constitution of India', provisions: ['Article 19(1)(f)', 'Article 19(1)(g)', 'Article 32'] }],
    legalKeywords: ['Company Not a Citizen', 'Article 19', 'Article 32', 'Corporate Personality'],
    constitutionalImpact: 'Clarified corporate standing in Article 32 writ petitions.',
    longTermImpact: 'Subsequent cases allowed shareholder-co-petitioners when shareholder rights were directly affected, while maintaining that companies are not citizens.',
    timeline: [{ year: '1963', event: 'Nine-judge Bench holds corporations are legal persons, not citizens.' }],
    relatedCases: ['salomon-v-salomon-1897-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ashbury-railway-1875-company',
    canonicalKey: 'ashbury-railway-1875',
    slug: 'ashbury-railway-carriage-and-iron-co-ltd-v-riche-1875',
    title: 'Ashbury Railway Carriage and Iron Co. Ltd. v. Riche',
    year: 1875,
    date: '',
    court: 'House of Lords (UK)',
    origin: 'Foreign Precedent (House of Lords)',
    citation: '(1875) LR 7 HL 653',
    subject: 'Company Law',
    judges: [],
    summary:
      'Established the Doctrine of Ultra Vires: contracts made beyond the objects stated in a company’s Memorandum of Association are void from inception and cannot be ratified even unanimously.',
    background:
      'Incorporated to build railway equipment, the company contracted with Riche to finance building a railway line in Belgium—an activity outside its memorandum’s objects clause—and later repudiated it.',
    legalIssues: [
      'Whether a contract outside a company’s objects clause is void (ultra vires) or capable of shareholder ratification.',
    ],
    petitionerArguments: [
      'Riche argued the contract was valid or ratified by shareholders.',
    ],
    respondentArguments: [
      'Financing a railway was outside the Memorandum of Association and beyond corporate capacity.',
    ],
    judgment:
      'The House of Lords held the contract ultra vires and void ab initio; even unanimous shareholder approval could not validate an act beyond the memorandum’s objects.',
    legalPrinciples: ['Doctrine of Ultra Vires', 'Binding Force of Memorandum Objects Clause'],
    constitutionalArticles: [],
    statutes: [{ name: 'Companies Act, 2013 (India)', provisions: ['Section 4(1)(c) (Objects in Memorandum)'] }],
    legalKeywords: ['Ultra Vires', 'Memorandum of Association', 'Objects Clause', 'Section 4(1)(c)', 'Foreign Precedent'],
    constitutionalImpact: 'Classic corporate capacity rule incorporated into Indian company law.',
    longTermImpact: 'Protects shareholders and creditors by confining company powers to stated corporate objects.',
    timeline: [{ year: '1875', event: 'House of Lords establishes ultra vires doctrine.' }],
    relatedCases: ['royal-british-bank-turquand-1856-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'royal-british-bank-turquand-1856-company',
    canonicalKey: 'royal-british-bank-turquand-1856',
    slug: 'royal-british-bank-v-turquand-1856',
    title: 'Royal British Bank v. Turquand',
    year: 1856,
    date: '',
    court: 'Court of Exchequer Chamber (England)',
    origin: 'Foreign Precedent (English Common Law)',
    citation: '(1856) 6 E & B 327; 119 ER 886',
    subject: 'Company Law',
    judges: [],
    summary:
      'Established the Doctrine of Indoor Management (Turquand Rule): bona fide outsiders dealing with a company are entitled to presume that internal corporate formalities and resolutions have been complied with.',
    background:
      'Directors borrowed money from Royal British Bank via a bond, though a required shareholder resolution under internal rules had not been passed. The liquidator sought to avoid liability.',
    legalIssues: [
      'Whether an innocent third party dealing with a company must verify internal compliance with shareholder resolutions.',
    ],
    petitionerArguments: [
      'The bank had no duty to audit internal company resolutions.',
    ],
    respondentArguments: [
      'Lack of the internal resolution made the borrowing unauthorised.',
    ],
    judgment:
      'The Court held the company bound by the bond. Outsiders acting in good faith may presume internal management procedures were properly followed.',
    legalPrinciples: ['Doctrine of Indoor Management (Turquand Rule)', 'Protection of Bona Fide Third Parties'],
    constitutionalArticles: [],
    statutes: [{ name: 'Company Law Principles', provisions: ['Indoor Management Exception to Constructive Notice'] }],
    legalKeywords: ['Indoor Management', 'Turquand Rule', 'Constructive Notice', 'Corporate Borrowing', 'Foreign Precedent'],
    constitutionalImpact: 'Essential balance to the doctrine of constructive notice in commercial transactions.',
    longTermImpact: 'Routinely applied in Indian banking and corporate contract disputes.',
    timeline: [{ year: '1856', event: 'Establishes the Turquand Rule of indoor management.' }],
    relatedCases: ['ashbury-railway-1875-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'dinshaw-maneckjee-petit-1927-company',
    canonicalKey: 'dinshaw-maneckjee-petit-1927',
    slug: 'sir-dinshaw-maneckjee-petit-re-1927',
    title: 'Sir Dinshaw Maneckjee Petit, Re',
    year: 1927,
    date: '',
    court: 'Bombay High Court',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1927 Bom 371',
    subject: 'Company Law',
    judges: [],
    summary:
      'Classic Indian precedent on lifting the corporate veil where private companies were created solely as a device to evade personal income tax liability.',
    background:
      'Sir Dinshaw Petit formed several private companies and transferred investments to them while retaining control and receiving the income back as ostensible loans to avoid personal super-tax.',
    legalIssues: [
      'Whether courts can pierce the corporate veil when companies are formed merely as devices to evade tax.',
    ],
    petitionerArguments: [
      'The companies were distinct legal entities holding the securities.',
    ],
    respondentArguments: [
      'The entities performed no real business and were sham devices for tax avoidance.',
    ],
    judgment:
      'The Bombay High Court pierced the corporate veil, examining true ownership and control, and held the corporate form could not be used as a device to evade tax.',
    legalPrinciples: ['Lifting / Piercing the Corporate Veil', 'Prevention of Tax Evasion via Sham Companies'],
    constitutionalArticles: [],
    statutes: [{ name: 'Company & Tax Law Principles', provisions: ['Lifting of Corporate Veil'] }],
    legalKeywords: ['Corporate Veil', 'Lifting Corporate Veil', 'Tax Avoidance', 'Sham Company', 'Bombay High Court'],
    constitutionalImpact: 'One of India’s earliest and most cited veil-piercing decisions.',
    longTermImpact: 'Paired with Salomon to demonstrate when corporate separateness yields to prevent fraud or tax evasion.',
    timeline: [{ year: '1927', event: 'Bombay High Court lifts corporate veil against tax-evasion shell entities.' }],
    relatedCases: ['salomon-v-salomon-1897-company', 'vodafone-2012-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'mc-mehta-oleum-1987-company',
    canonicalKey: 'mc-mehta-oleum-1987',
    slug: 'm-c-mehta-v-union-of-india-oleum-gas-leak-1987-company',
    title: 'M.C. Mehta v. Union of India (Oleum Gas Leak Case)',
    year: 1987,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1987) 1 SCC 395; AIR 1987 SC 1086',
    subject: 'Company Law',
    judges: [],
    summary:
      'Formulated India’s doctrine of Absolute Liability for corporate enterprises engaged in hazardous or inherently dangerous activities, rejecting the exceptions to Rylands v. Fletcher.',
    background:
      'In December 1985, oleum gas leaked from Shriram Food and Fertiliser Industries’ chemical plant in Delhi, injuring residents and triggering petitions for compensation and industrial safety.',
    legalIssues: [
      'What standard of corporate liability applies to enterprises conducting hazardous or inherently dangerous industrial activities?',
    ],
    petitionerArguments: [
      'Hazardous industrial enterprises owe unconditional responsibility for harm without relying on Rylands v. Fletcher exceptions.',
    ],
    respondentArguments: [
      'Liability should follow traditional fault or Rylands strict liability rules.',
    ],
    judgment:
      'The Supreme Court established Absolute Liability: an enterprise engaged in hazardous or inherently dangerous activity owes an absolute and non-delegable duty to ensure no harm results, with zero Rylands exceptions and compensation scaled to enterprise capacity.',
    legalPrinciples: ['Doctrine of Absolute Liability', 'Non-Delegable Corporate Duty for Hazardous Activities'],
    constitutionalArticles: ['Article 32'],
    statutes: [{ name: 'Constitution of India', provisions: ['Article 32'] }],
    legalKeywords: ['Absolute Liability', 'Oleum Gas Leak', 'Hazardous Industry', 'Corporate Liability', 'Article 32'],
    constitutionalImpact: 'Created an indigenous constitutional-tort standard of corporate accountability.',
    longTermImpact: 'Cross-listed in Environment Law and foundational to industrial safety regulation in India.',
    timeline: [
      { year: '1985', event: 'Oleum gas leaks from Shriram plant in Delhi.' },
      { year: '1987', event: 'Supreme Court establishes Absolute Liability.' },
    ],
    relatedCases: ['rylands-v-fletcher-1868-torts', 'vellore-citizens-1996-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'needle-industries-1981-company',
    canonicalKey: 'needle-industries-1981',
    slug: 'needle-industries-india-ltd-v-needle-industries-newey-1981',
    title: 'Needle Industries (India) Ltd. v. Needle Industries Newey (India) Holding Ltd.',
    year: 1981,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1981) 3 SCC 331; AIR 1981 SC 1298',
    subject: 'Company Law',
    judges: [],
    summary:
      'Held that a technically irregular corporate act or share allotment does not automatically constitute oppression under company law unless shown to be unfair, burdensome, and lacking probity.',
    background:
      'Foreign shareholders challenged an additional share allotment by Needle Industries India Ltd. as an oppressive measure intended to dilute their shareholding control.',
    legalIssues: [
      'Whether technical irregularity in share allotment amounts to oppression and mismanagement, and what fiduciary duties directors owe.',
    ],
    petitionerArguments: [
      'The allotment unfairly reduced foreign shareholders’ voting influence.',
    ],
    respondentArguments: [
      'The allotment served legitimate FERA compliance and capital needs of the company.',
    ],
    judgment:
      'The Supreme Court held that an isolated or technically irregular act does not automatically amount to oppression; examining purpose and fairness, oppression was not established on the facts.',
    legalPrinciples: [
      'Oppression vs. Technical Irregularity',
      'Fiduciary Duties of Directors in Share Allotments',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Companies Act',
        provisions: ['Sections 397 & 398, Companies Act, 1956', 'Sections 241 & 242, Companies Act, 2013'],
      },
    ],
    legalKeywords: ['Oppression and Mismanagement', 'Share Allotment', 'Directors Duties', 'Section 241', 'Section 242'],
    constitutionalImpact: 'Authoritative Indian benchmark for minority shareholder oppression claims.',
    longTermImpact: 'Routinely applied alongside Tata Consultancy Services v. Cyrus Investments (2021).',
    timeline: [{ year: '1981', event: 'Supreme Court defines oppression standards and directors’ fiduciary duties.' }],
    relatedCases: ['tcs-cyrus-mistry-2021-company', 'lic-v-escorts-1986-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'lic-v-escorts-1986-company',
    canonicalKey: 'lic-v-escorts-1986',
    slug: 'life-insurance-corporation-of-india-v-escorts-ltd-1986',
    title: 'Life Insurance Corporation of India v. Escorts Ltd.',
    year: 1986,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1986) 1 SCC 264; AIR 1986 SC 1370',
    subject: 'Company Law',
    judges: [],
    summary:
      'Upheld shareholder democracy, ruling that a major shareholder like LIC has an unfettered statutory right to requisition an EGM and seek removal/appointment of directors.',
    background:
      'LIC, a major shareholder in Escorts Ltd., requisitioned an extraordinary general meeting (EGM) to replace certain directors. Escorts challenged the requisition notice.',
    legalIssues: [
      'Whether a shareholder can be restrained from exercising statutory rights to requisition an EGM and remove directors.',
    ],
    petitionerArguments: [
      'Shareholders hold statutory rights to convene meetings and vote on board composition without disclosing reasons.',
    ],
    respondentArguments: [
      'LIC’s requisition as a public institution was arbitrary and improper.',
    ],
    judgment:
      'The Supreme Court upheld LIC’s right as a shareholder to requisition an EGM and propose resolutions removing and appointing directors, affirming corporate shareholder democracy.',
    legalPrinciples: ['Shareholder Democracy', 'Right to Requisition EGM and Remove Directors'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Companies Act, 2013',
        provisions: ['Section 169 (Removal of directors)', 'Section 100 (Calling of EGM)', 'Section 115'],
      },
    ],
    legalKeywords: ['Shareholder Democracy', 'EGM', 'Removal of Directors', 'Section 169', 'Section 100'],
    constitutionalImpact: 'Landmark affirmation of shareholder voting rights in corporate governance.',
    longTermImpact: 'Protects institutional and minority shareholders’ statutory governance rights.',
    timeline: [{ year: '1986', event: 'Supreme Court affirms shareholder right to requisition EGM and remove directors.' }],
    relatedCases: ['needle-industries-1981-company', 'tcs-cyrus-mistry-2021-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vodafone-2012-company',
    canonicalKey: 'vodafone-2012',
    slug: 'vodafone-international-holdings-bv-v-union-of-india-2012-company',
    title: 'Vodafone International Holdings B.V. v. Union of India',
    year: 2012,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2012) 6 SCC 613; AIR 2012 SC 3196',
    subject: 'Company Law',
    judges: [],
    summary:
      'Upheld corporate structuring in offshore share transfers, holding under the pre-amendment Income Tax Act that an offshore transfer between non-residents did not attract Indian capital gains tax.',
    background:
      'Vodafone (Netherlands) acquired shares of a Cayman Islands entity from Hutchison, indirectly acquiring control of Hutchison Essar Ltd. in India. Indian tax authorities demanded capital gains withholding tax.',
    legalIssues: [
      'Whether offshore transfer of shares of a foreign holding company indirectly transferring control over an Indian company attracted Indian capital gains tax under Section 9.',
    ],
    petitionerArguments: [
      'The transaction occurred offshore between foreign entities and could not be taxed under Section 9 as it stood.',
    ],
    respondentArguments: [
      'The transaction’s substance transferred underlying Indian telecom assets and rights.',
    ],
    judgment:
      'The Supreme Court ruled in Vodafone’s favour under the law then in force, respecting corporate structures unless proved to be a sham ("look at" rather than "look through"). Parliament later enacted retrospective amendments, subsequently repealed in 2021.',
    legalPrinciples: ['Respect for Genuine Corporate Structuring', 'Offshore Share Transfers and Territorial Nexus'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Income Tax Act, 1961',
        provisions: ['Section 9', 'Section 195'],
      },
    ],
    legalKeywords: ['Vodafone', 'Corporate Structuring', 'Offshore Transfer', 'Corporate Veil', 'Capital Gains'],
    constitutionalImpact: 'Major authority on corporate structuring, foreign investment certainty, and veil-respect.',
    longTermImpact: 'Cross-listed in Taxation Law; prompted retrospective legislation in 2012 later withdrawn in 2021.',
    timeline: [
      { year: '2012', event: 'Supreme Court rules in favour of Vodafone; Finance Act 2012 introduces retrospective amendment.' },
      { year: '2021', event: 'Taxation Laws (Amendment) Act, 2021 withdraws retrospective tax demands.' },
    ],
    relatedCases: ['dinshaw-maneckjee-petit-1927-company', 'azadi-bachao-2003-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'innoventive-industries-2017-company',
    canonicalKey: 'innoventive-industries-2017',
    slug: 'innoventive-industries-ltd-v-icici-bank-2017-company',
    title: 'Innoventive Industries Ltd. v. ICICI Bank',
    year: 2017,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2018) 1 SCC 407; AIR 2017 SC 4657',
    subject: 'Company Law',
    judges: [],
    summary:
      'First major Supreme Court ruling on the Insolvency and Bankruptcy Code, 2016, holding that Section 238 IBC overrides conflicting State relief laws and defining Section 7 default admission.',
    background:
      'After Innoventive defaulted on ICICI Bank loans, ICICI initiated CIRP under Section 7 IBC. Innoventive invoked a Maharashtra relief statute suspending creditor remedies.',
    legalIssues: [
      'Whether the Insolvency and Bankruptcy Code, 2016 overrides conflicting State legislation under Section 238, and what triggers Section 7 admission.',
    ],
    petitionerArguments: [
      'The Maharashtra Act temporarily protected the distressed company from debt enforcement.',
    ],
    respondentArguments: [
      'Section 238 IBC has an overriding non-obstante effect over inconsistent laws.',
    ],
    judgment:
      'The Supreme Court held the IBC prevails over conflicting State law via Section 238 and clarified that once debt due and default are established on a complete Section 7 application, NCLT must admit it.',
    legalPrinciples: ['Overriding Effect of IBC (Section 238)', 'Default Trigger for Corporate Insolvency Admission'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Insolvency and Bankruptcy Code, 2016',
        provisions: ['Section 7', 'Section 14', 'Section 238'],
      },
    ],
    legalKeywords: ['IBC', 'Section 238', 'Section 7', 'Insolvency', 'Default', 'Corporate Insolvency'],
    constitutionalImpact: 'Established parliamentary supremacy and uniform national insolvency resolution under the IBC.',
    longTermImpact: 'Cross-listed in IBC; foundational authority for corporate insolvency litigation.',
    timeline: [{ year: '2017', event: 'Supreme Court affirms Section 238 overriding effect of IBC.' }],
    relatedCases: ['swiss-ribbons-2019-ibc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'tcs-cyrus-mistry-2021-company',
    canonicalKey: 'tcs-cyrus-mistry-2021',
    slug: 'tata-consultancy-services-ltd-v-cyrus-investments-pvt-ltd-2021',
    title: 'Tata Consultancy Services Ltd. v. Cyrus Investments Pvt. Ltd.',
    year: 2021,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2021) 9 SCC 449; AIR 2021 SC 2102',
    subject: 'Company Law',
    judges: [],
    summary:
      'Set aside NCLAT’s reinstatement order in the Tata–Mistry dispute, holding that removal of an executive chairman alone does not constitute oppression or mismanagement under Sections 241–242.',
    background:
      'Following Cyrus Mistry’s 2016 removal as Tata Sons Chairman, Cyrus Investments petitioned the NCLT alleging oppression and mismanagement regarding board decisions, Articles of Association, and minority rights.',
    legalIssues: [
      'Whether removal of a chairman and board governance actions amounted to oppression and mismanagement under Sections 241 and 242 of the Companies Act, 2013.',
    ],
    petitionerArguments: [
      'Tata Sons acted within its Articles of Association and removal from executive office is not oppression.',
    ],
    respondentArguments: [
      'Governance practices and Articles unfairly prejudiced the Shapoorji Pallonji minority group.',
    ],
    judgment:
      'The Supreme Court allowed the Tata appeals and set aside NCLAT’s order, holding that removal from executive chairmanship does not by itself amount to oppression or mismanagement and judicial intervention must strictly satisfy Sections 241–242.',
    legalPrinciples: ['Oppression & Mismanagement Thresholds (Sections 241–242)', 'Corporate Governance & Majority Rule'],
    constitutionalArticles: [],
    statutes: [{ name: 'Companies Act, 2013', provisions: ['Section 241', 'Section 242'] }],
    legalKeywords: ['Tata Sons', 'Cyrus Mistry', 'Oppression and Mismanagement', 'Section 241', 'Section 242', 'Corporate Governance'],
    constitutionalImpact: 'Clarified strict statutory limits on tribunal intervention in boardroom governance.',
    longTermImpact: 'Leading modern precedent on Indian corporate governance and minority shareholder remedies.',
    timeline: [
      { year: '2016', event: 'Removal of Cyrus Mistry as Chairman of Tata Sons.' },
      { year: '2021', event: 'Supreme Court sets aside NCLAT order and clarifies Sections 241–242.' },
    ],
    relatedCases: ['needle-industries-1981-company', 'lic-v-escorts-1986-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'sfio-aditya-sarda-2025-company',
    canonicalKey: 'sfio-aditya-sarda-2025',
    slug: 'serious-fraud-investigation-office-v-aditya-sarda-2025',
    title: 'Serious Fraud Investigation Office v. Aditya Sarda',
    year: 2025,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '2025 INSC 477; 2025 SCC OnLine SC 764',
    subject: 'Company Law',
    judges: [],
    summary:
      'Held that the stringent twin bail conditions under Section 212(6) of the Companies Act, 2013 are mandatory for Section 447 corporate fraud offences and also govern anticipatory bail applications.',
    background:
      'During SFIO prosecution of alleged corporate fraud involving Adarsh Group companies, certain accused avoided court warrants and secured anticipatory bail from the High Court, prompting an SFIO appeal.',
    legalIssues: [
      'Whether the mandatory bail restrictions in Section 212(6) of the Companies Act, 2013 for Section 447 fraud apply to anticipatory bail.',
    ],
    petitionerArguments: [
      'Section 212(6) conditions apply rigorously to economic offences under Section 447, including anticipatory bail.',
    ],
    respondentArguments: [
      'Accused sought protection from arrest under Section 438 CrPC anticipatory bail.',
    ],
    judgment:
      'The Supreme Court set aside the anticipatory bail orders, holding that Section 212(6) restrictions are mandatory for Section 447 offences and apply to anticipatory bail as well, especially where accused evade warrants.',
    legalPrinciples: ['Mandatory Section 212(6) Bail Restrictions for Section 447 Fraud', 'Economic Offences & Anticipatory Bail'],
    constitutionalArticles: [],
    statutes: [
      { name: 'Companies Act, 2013', provisions: ['Section 212(6)', 'Section 447'] },
      { name: 'Old Code of Criminal Procedure', provisions: ['Section 82', 'Section 438'] },
    ],
    legalKeywords: ['SFIO', 'Section 212(6)', 'Section 447', 'Corporate Fraud', 'Anticipatory Bail', 'Economic Offences'],
    constitutionalImpact: 'Reinforced statutory rigour against serious corporate fraud.',
    longTermImpact: 'Governs bail standards in SFIO prosecutions under the Companies Act, 2013.',
    timeline: [{ year: '2025', event: 'Supreme Court mandates Section 212(6) conditions in anticipatory bail for corporate fraud.' }],
    relatedCases: ['sanofi-india-cbi-2026-company', 'gurbaksh-singh-sibbia-1980-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'sanofi-india-cbi-2026-company',
    canonicalKey: 'sanofi-india-cbi-2026',
    slug: 'sanofi-india-ltd-v-central-bureau-of-investigation-2026',
    title: 'Sanofi India Ltd. v. Central Bureau of Investigation',
    year: 2026,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '2026 INSC 957; 2026 LiveLaw (SC) 904',
    subject: 'Company Law',
    judges: [],
    summary:
      'Held that criminal proceedings against a company for mens rea offences cannot be quashed at the threshold merely because the specific natural person whose intent is attributable has not been arraigned alongside it.',
    background:
      'Sanofi India Ltd. challenged criminal proceedings requiring mens rea, arguing prosecution could not proceed without identifying and arraigning the natural person whose guilty intention was attributed to the corporate entity.',
    legalIssues: [
      'Whether a company can be criminally prosecuted for a mens rea offence without simultaneously identifying and arraigning a specific natural person.',
    ],
    petitionerArguments: [
      'Absent arraignment of an identifiable directing mind, mens rea cannot be established against the company.',
    ],
    respondentArguments: [
      'Prima facie allegations of corporate wrongdoing suffice at the threshold, with individual attribution left for trial.',
    ],
    judgment:
      'The Supreme Court dismissed the company’s appeal, holding that criminal proceedings cannot be quashed at the threshold merely because a natural person has not been named alongside the company; attribution of mental state can be examined at trial once prima facie offence is disclosed.',
    legalPrinciples: ['Corporate Criminal Liability', 'Attribution of Mens Rea at Trial Stage'],
    constitutionalArticles: [],
    statutes: [{ name: 'Criminal Procedure & Corporate Criminal Law', provisions: ['Section 482 CrPC', 'Attribution of Mens Rea'] }],
    legalKeywords: ['Corporate Criminal Liability', 'Mens Rea', 'Section 482 CrPC', 'Sanofi India', 'Attribution'],
    constitutionalImpact: 'Clarified corporate criminal accountability standards in India.',
    longTermImpact: 'Prevents premature quashing of corporate prosecutions solely on procedural non-arraignment of officers.',
    timeline: [{ year: '2026', event: 'Supreme Court declines to quash corporate mens rea prosecution at threshold.' }],
    relatedCases: ['sfio-aditya-sarda-2025-company', 'salomon-v-salomon-1897-company'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

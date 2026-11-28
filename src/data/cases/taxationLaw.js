/**
 * Taxation Law — 6 Landmark Judgments
 * Source: notes2.docx
 * Note: Statutory references reflect the Income-tax Act, 1961 and CGST/IGST Acts, 2017 as applicable when decided (noting the Income-tax Act, 2025 for later tax years).
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'India Code (Taxation Legislation)', url: 'https://www.indiacode.nic.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const TAXATION_LAW_CASES = [
  {
    id: 'kp-varghese-1981-tax',
    canonicalKey: 'kp-varghese-1981',
    slug: 'k-p-varghese-v-income-tax-officer-1981',
    title: 'K.P. Varghese v. Income Tax Officer',
    year: 1981,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1981) 4 SCC 173',
    subject: 'Taxation Law',
    judges: [],
    summary:
      'Held that Section 52(2) of the Income-tax Act, 1961 did not permit taxing notional fair market value without Revenue proving actual understatement of consideration—affirming tax applies to real income, not hypothetical gains.',
    background:
      'The Income Tax Officer substituted fair market value under Section 52 to compute capital gains on an immovable property transfer solely because stated consideration was lower than market value.',
    legalIssues: [
      'Does Section 52 permit substituting fair market value automatically, or must Revenue prove actual understatement of consideration?',
    ],
    petitionerArguments: ['The assessee received no extra consideration and bona fide transactions cannot be taxed on notional gains.'],
    respondentArguments: ['Gap between declared price and market value triggered Section 52(2) deeming valuation.'],
    judgment:
      'The Supreme Court held Section 52 applies only to understatement where Revenue proves the transferor actually received more than declared, noting tax falls on real gains rather than notional value. (Parliament later enacted Section 50C for stamp-duty valuation.)',
    legalPrinciples: ['Real Income vs. Notional Gains', 'Burden on Revenue to Prove Understatement', 'Purposive Anti-Avoidance Construction'],
    constitutionalArticles: [],
    statutes: [{ name: 'Income-tax Act, 1961', provisions: ['Section 45', 'Section 48', 'Section 52 (since omitted)', 'Section 50C'] }],
    legalKeywords: ['K.P. Varghese', 'Capital Gains', 'Real Income', 'Section 52', 'Section 50C', 'Taxation'],
    constitutionalImpact: 'Protected bona fide taxpayers against arbitrary market-value tax assessments.',
    longTermImpact: 'Key precedent on burden of proof and purposive construction of fiscal anti-avoidance clauses.',
    timeline: [{ year: '1981', event: 'Supreme Court restricts Section 52 to proved understatement of consideration.' }],
    relatedCases: ['mcdowell-1985-tax', 'vodafone-2012-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'mcdowell-1985-tax',
    canonicalKey: 'mcdowell-1985',
    slug: 'mcdowell-and-co-ltd-v-commercial-tax-officer-1985',
    title: 'McDowell and Co. Ltd. v. Commercial Tax Officer',
    year: 1985,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1985) 3 SCC 230',
    subject: 'Taxation Law',
    judges: ['Justice O. Chinnappa Reddy'],
    summary:
      'Distinguished legitimate tax planning from colourable tax-avoidance devices, holding that excise duty paid directly by buyers formed part of taxable sales turnover.',
    background:
      'McDowell structured liquor sales so buyers paid excise duty directly to the government, excluding it from McDowell’s invoice price to reduce Andhra Pradesh sales tax.',
    legalIssues: [
      'Is a colourable device designed purely to avoid tax legitimate under the Westminster principle in India?',
    ],
    petitionerArguments: ['Under the Duke of Westminster principle, taxpayers may arrange affairs to minimise tax legally.'],
    respondentArguments: ['Excise duty was the manufacturer’s primary statutory liability merely routed through buyers to evade sales tax.'],
    judgment:
      'The Supreme Court upheld the tax assessment. Justice Chinnappa Reddy observed that while legitimate tax planning within law is permissible, colourable devices cannot be part of tax planning (later clarified and contextualised in Azadi Bachao and Vodafone).',
    legalPrinciples: ['Tax Planning vs. Colourable Avoidance Devices', 'Substance Over Form in Fiscal Law'],
    constitutionalArticles: ['Article 265'],
    statutes: [
      { name: 'Fiscal & Constitutional Provisions', provisions: ['Andhra Pradesh General Sales Tax Act, 1957', 'Central Excises and Salt Act, 1944', 'Constitution Article 265'] },
    ],
    legalKeywords: ['Tax Avoidance', 'Colourable Device', 'Westminster Principle', 'McDowell', 'Turnover', 'Article 265'],
    constitutionalImpact: 'Sparked India’s landmark judicial debate between form and substance in tax planning.',
    longTermImpact: 'Read together with Azadi Bachao Andolan (2003) and Vodafone (2012).',
    timeline: [{ year: '1985', event: 'Constitution Bench disapproves colourable tax-avoidance devices.' }],
    relatedCases: ['azadi-bachao-2003-tax', 'vodafone-2012-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'azadi-bachao-2003-tax',
    canonicalKey: 'azadi-bachao-2003',
    slug: 'union-of-india-v-azadi-bachao-andolan-2003',
    title: 'Union of India v. Azadi Bachao Andolan',
    year: 2003,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2003) 263 ITR 706 (SC)',
    subject: 'Taxation Law',
    judges: [],
    summary:
      'Upheld CBDT Circular No. 789 recognising Mauritius Tax Residency Certificates under the India–Mauritius DTAC, holding treaty shopping was not per se illegal and clarifying McDowell.',
    background:
      'CBDT Circular 789 (2000) treated a Mauritius Tax Residency Certificate as sufficient proof of residence and beneficial ownership for capital gains exemption under the India–Mauritius DTAC. The Delhi High Court quashed the circular.',
    legalIssues: [
      'Is "treaty shopping" inherently unlawful in India, and was CBDT Circular 789 valid under Section 119?',
    ],
    petitionerArguments: ['Treaty residency certificates and Section 90/119 circulars reflect sovereign bilateral treaty policy.'],
    respondentArguments: ['Routing investments via Mauritius shell entities was a colourable tax-avoidance device barred by McDowell.'],
    judgment:
      'The Supreme Court upheld Circular 789, holding treaty shopping was not illegitimate per se when enabled by bilateral treaty design, corporate veils cannot be lifted absent sham evidence, and McDowell did not outlaw all tax planning.',
    legalPrinciples: ['Sanctity of Double Taxation Avoidance Treaties (Section 90)', 'Treaty Shopping & Tax Residency Certificate', 'Clarification of McDowell'],
    constitutionalArticles: [],
    statutes: [
      { name: 'Income-tax Act & DTAC', provisions: ['Sections 90 & 119 Income-tax Act, 1961', 'India–Mauritius DTAC Articles 4 & 13', 'CBDT Circulars 682 & 789'] },
    ],
    legalKeywords: ['DTAC', 'Treaty Shopping', 'Circular 789', 'Mauritius Route', 'Section 90', 'Azadi Bachao'],
    constitutionalImpact: 'Provided certainty to cross-border foreign institutional investment for over a decade.',
    longTermImpact: 'Preceded the 2016 India–Mauritius Protocol renegotiation and GAAR framework.',
    timeline: [
      { year: '2000', event: 'CBDT issues Circular No. 789.' },
      { year: '2003', event: 'Supreme Court upholds Circular 789 and treaty certainty.' },
    ],
    relatedCases: ['mcdowell-1985-tax', 'vodafone-2012-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vodafone-2012-tax',
    canonicalKey: 'vodafone-2012',
    slug: 'vodafone-international-holdings-bv-v-union-of-india-2012-tax',
    title: 'Vodafone International Holdings B.V. v. Union of India',
    year: 2012,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2012) 6 SCC 613',
    subject: 'Taxation Law',
    judges: [],
    summary:
      'Adopted the "look at" holistic test over "look through", holding Section 9(1)(i) of the Income-tax Act, 1961 did not reach an offshore share transfer between non-residents merely because underlying Indian assets were indirectly controlled.',
    background:
      'In 2007, Hutchison (Cayman) transferred shares of CGP Investments (Cayman) to Vodafone (Netherlands), indirectly transferring control over Hutchison Essar Ltd. in India. Revenue sought withholding tax under Sections 9 and 195.',
    legalIssues: [
      'Did Indian tax authorities have territorial jurisdiction under Section 9(1)(i) to tax an offshore transfer of shares between non-residents?',
    ],
    petitionerArguments: ['Section 9(1)(i) did not contain look-through language for indirect transfers of shares of foreign companies.'],
    respondentArguments: ['Real underlying economic rights and telecom assets were situated in India.'],
    judgment:
      'By majority, the Supreme Court held for Vodafone: Section 9(1)(i) did not tax indirect transfers; courts must "look at" the transaction holistically rather than "look through" valid corporate structures absent sham. (Overridden by Finance Act 2012 retrospective amendment, later repealed by Taxation Laws (Amendment) Act, 2021.)',
    legalPrinciples: ['"Look At" vs. "Look Through" Approach', 'Territorial Limits of Section 9(1)(i) Source Taxation'],
    constitutionalArticles: [],
    statutes: [
      { name: 'Income-tax Act, 1961', provisions: ['Sections 2(14), 5, 9(1)(i), 195, 201', 'Finance Act 2012 (repealed by 2021 Amendment)'] },
    ],
    legalKeywords: ['Vodafone', 'Indirect Transfer', 'Look At Approach', 'Capital Gains', 'Section 9(1)(i)', 'Taxation'],
    constitutionalImpact: 'Landmark cross-border tax certainty ruling affirming statutory strictness.',
    longTermImpact: 'Cross-listed in Company Law; shaped international M&A structuring and 2021 retrospective-tax repeal.',
    timeline: [
      { year: '2012', event: 'Supreme Court rules in favour of Vodafone; Finance Act 2012 amends Section 9 retrospectively.' },
      { year: '2021', event: 'Taxation Laws (Amendment) Act, 2021 repeals retrospective indirect-transfer tax.' },
    ],
    relatedCases: ['azadi-bachao-2003-tax', 'mcdowell-1985-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'mafatlal-industries-1997-tax',
    canonicalKey: 'mafatlal-industries-1997',
    slug: 'mafatlal-industries-ltd-v-union-of-india-1997',
    title: 'Mafatlal Industries Ltd. v. Union of India',
    year: 1997,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1997) 5 SCC 536',
    subject: 'Taxation Law',
    judges: [],
    summary:
      'Nine-judge Constitution Bench established the framework for indirect tax refunds—enforcing statutory limitation/machinery under Section 11B Central Excise Act and applying the Doctrine of Unjust Enrichment.',
    background:
      'Manufacturers who had paid excise or customs duties later declared unlawful claimed refunds beyond statutory limits or directly via writ petitions despite having passed the tax burden onto consumers.',
    legalIssues: [
      'When can a taxpayer claim refund of taxes paid under mistake of law or unconstitutional levy, and does unjust enrichment bar windfall refunds?',
    ],
    petitionerArguments: ['Under Article 265, unconstitutionally collected tax must be refunded without statutory limitation or unjust enrichment bars.'],
    respondentArguments: ['Refunding tax already collected from consumers creates an undeserved windfall for manufacturers.'],
    judgment:
      'A nine-judge Bench held refund claims must follow statutory machinery (Section 11B Central Excise Act / Section 27 Customs Act) within limitation, and unjust enrichment bars refund where the burden was passed on—diverting funds to the Consumer Welfare Fund (writ relief remaining only for unconstitutional levies where burden was not passed on).',
    legalPrinciples: ['Doctrine of Unjust Enrichment in Tax Refunds', 'Primacy of Statutory Refund Machinery', 'Article 265 & Consumer Welfare Fund'],
    constitutionalArticles: ['Article 32', 'Article 226', 'Article 265'],
    statutes: [
      { name: 'Indirect Tax & Constitutional Provisions', provisions: ['Central Excise Act, 1944 Section 11B', 'Customs Act, 1962 Section 27', 'Articles 32, 226, 265'] },
    ],
    legalKeywords: ['Unjust Enrichment', 'Tax Refund', 'Article 265', 'Section 11B', 'Mafatlal Industries', 'Consumer Welfare Fund'],
    constitutionalImpact: 'Nine-judge benchmark harmonising Article 265 legality with equitable anti-windfall policy.',
    longTermImpact: 'Continues to govern indirect tax and GST refund unjust-enrichment scrutiny.',
    timeline: [{ year: '1997', event: 'Nine-judge Bench establishes unjust enrichment framework for tax refunds.' }],
    relatedCases: ['mohit-minerals-2022-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'mohit-minerals-2022-tax',
    canonicalKey: 'mohit-minerals-2022',
    slug: 'union-of-india-v-mohit-minerals-pvt-ltd-2022',
    title: 'Union of India v. Mohit Minerals Pvt. Ltd.',
    year: 2022,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2022) 10 SCC 700',
    subject: 'Taxation Law',
    judges: [],
    summary:
      'Landmark GST fiscal-federalism judgment holding that GST Council recommendations under Article 279A have persuasive—not binding—force on Parliament and State Legislatures, and striking down reverse-charge IGST on ocean freight in CIF imports as double taxation of a composite supply.',
    background:
      'Importers buying coal on CIF basis were levied 5% IGST on ocean freight under notifications treating the Indian importer as recipient of foreign shipping services, despite IGST already covering the composite CIF value.',
    legalIssues: [
      'Are GST Council recommendations binding on the Union and States, and is reverse-charge IGST on CIF ocean freight valid?',
    ],
    petitionerArguments: ['GST Council recommendations bind legislatures under Article 279A and separate service tax was valid.'],
    respondentArguments: ['Taxing ocean freight separately violated composite supply under CGST/IGST Acts and GST Council only recommends.'],
    judgment:
      'The Supreme Court struck down the ocean-freight IGST levy as impermissible double taxation on a composite supply and held that under cooperative federalism (Articles 246A and 279A), GST Council recommendations are persuasive rather than legally binding on legislatures.',
    legalPrinciples: ['Cooperative Federalism in GST (Persuasive Value of GST Council Recommendations)', 'Composite Supply & Prohibition of Double Taxation on CIF Ocean Freight'],
    constitutionalArticles: ['Article 246A', 'Article 269A', 'Article 279A'],
    statutes: [
      {
        name: 'GST & Constitutional Laws',
        provisions: ['Constitution Articles 246A, 269A, 279A', 'IGST Act, 2017 Sections 5 & 8', 'CGST Act, 2017 Section 9(3)'],
      },
    ],
    legalKeywords: ['GST Council', 'Cooperative Federalism', 'Article 246A', 'Article 279A', 'Ocean Freight', 'Composite Supply', 'Mohit Minerals'],
    constitutionalImpact: 'Redefined India’s GST fiscal federalism by affirming simultaneous legislative autonomy of Parliament and States.',
    longTermImpact: 'Anchor precedent in all constitutional challenges to GST notifications and Council decisions.',
    timeline: [{ year: '2022', event: 'Supreme Court clarifies persuasive nature of GST Council recommendations and quashes ocean-freight IGST.' }],
    relatedCases: ['mafatlal-industries-1997-tax'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

/**
 * Family Law — 6 Landmark Judgments
 * Source: notes.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'India Code (Central Legislation)', url: 'https://www.indiacode.nic.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const FAMILY_LAW_CASES = [
  {
    id: 'shah-bano-1985-family',
    canonicalKey: 'shah-bano-1985',
    slug: 'mohd-ahmed-khan-v-shah-bano-begum-1985',
    title: 'Mohd. Ahmed Khan v. Shah Bano Begum',
    year: 1985,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1985) 2 SCC 556; AIR 1985 SC 945',
    subject: 'Family Law',
    judges: [],
    summary:
      'Held that Section 125 CrPC is a secular remedy against destitution applying to a divorced Muslim woman unable to maintain herself, and payment of mehr does not automatically bar the statutory claim.',
    background:
      'Shah Bano, a divorced Muslim woman unable to maintain herself, claimed maintenance from her former husband under Section 125 CrPC. He contended that his liability was limited by Muslim personal law and payment of mehr.',
    legalIssues: [
      'Could a divorced Muslim woman claim the secular maintenance remedy under Section 125 CrPC?',
    ],
    petitionerArguments: [
      'Under Muslim personal law, post-divorce obligation ended after iddat and payment of mehr.',
    ],
    respondentArguments: [
      'Section 125 CrPC applies uniformly to prevent destitution regardless of personal law.',
    ],
    judgment:
      'The Supreme Court held that Section 125 CrPC applied to a divorced Muslim woman unable to maintain herself; mehr did not automatically defeat the statutory claim, treating it as a secular measure against destitution.',
    legalPrinciples: ['Secular Maintenance Remedy (Section 125 CrPC / Section 144 BNSS)', 'Mehr Does Not Defeat Destitution Claim'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Maintenance & Personal Law Statutes',
        provisions: ['CrPC Section 125 (historical)', 'BNSS Section 144', 'Muslim Women (Protection of Rights on Divorce) Act, 1986'],
      },
    ],
    legalKeywords: ['Maintenance', 'Shah Bano', 'Section 125 CrPC', 'BNSS Section 144', 'Mehr', 'Secular Remedy'],
    constitutionalImpact: 'Foundational maintenance decision later read with the 1986 Act and Danial Latifi (2001).',
    longTermImpact: 'In current procedure, CrPC Section 125 corresponds to Section 144 BNSS.',
    timeline: [
      { year: '1985', event: 'Supreme Court affirms Section 125 CrPC maintenance remedy.' },
      { year: '1986', event: 'Muslim Women (Protection of Rights on Divorce) Act, 1986 enacted.' },
      { year: '2001', event: 'Danial Latifi upholds fair and reasonable provision beyond iddat.' },
    ],
    relatedCases: ['rajnesh-neha-2021-family', 'shayara-bano-2017-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'sarla-mudgal-1995-family',
    canonicalKey: 'sarla-mudgal-1995',
    slug: 'sarla-mudgal-v-union-of-india-1995',
    title: 'Sarla Mudgal v. Union of India',
    year: 1995,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1995) 3 SCC 635; AIR 1995 SC 1531',
    subject: 'Family Law',
    judges: [],
    summary:
      'Held that religious conversion to Islam by a married Hindu man does not dissolve his subsisting Hindu marriage, and a second marriage contracted during its subsistence is void and attracts bigamy liability.',
    background:
      'Hindu husbands converted to Islam and contracted second marriages without dissolving their existing Hindu marriages, claiming conversion permitted polygamy.',
    legalIssues: [
      'Does conversion to Islam dissolve a subsisting Hindu marriage and permit a second marriage?',
    ],
    petitionerArguments: ['Conversion cannot be used as a device to evade existing Hindu marriage obligations and solemnise bigamous marriages.'],
    respondentArguments: ['Personal law following conversion permitted polygamy.'],
    judgment:
      'The Supreme Court held that conversion does not itself dissolve a Hindu marriage. A second marriage during the subsistence of the first is void and may attract bigamy liability under the penal law then in force.',
    legalPrinciples: ['Conversion Does Not Dissolve Subsisting Hindu Marriage', 'Protection of Monogamy & Bigamy Liability'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Family & Penal Statutes',
        provisions: [
          'Hindu Marriage Act, 1955 Sections 5(i), 11, and 17',
          'IPC Section 494 (historical)',
          'Bharatiya Nyaya Sanhita, 2023',
        ],
      },
    ],
    legalKeywords: ['Bigamy', 'Conversion', 'Hindu Marriage Act', 'Monogamy', 'Section 494 IPC', 'Sarla Mudgal'],
    constitutionalImpact: 'Protected matrimonial stability and prevented fraudulent conversion to evade monogamy.',
    longTermImpact: 'Read alongside Lily Thomas v. Union of India (2000) and Bharatiya Nyaya Sanhita, 2023 bigamy provisions.',
    timeline: [
      { year: '1995', event: 'Supreme Court holds conversion does not dissolve subsisting Hindu marriage.' },
      { year: '2000', event: 'Reaffirmed in Lily Thomas v. Union of India.' },
    ],
    relatedCases: ['shayara-bano-2017-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'githa-hariharan-1999-family',
    canonicalKey: 'githa-hariharan-1999',
    slug: 'githa-hariharan-v-reserve-bank-of-india-1999',
    title: 'Githa Hariharan v. Reserve Bank of India',
    year: 1999,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1999) 2 SCC 228; AIR 1999 SC 1149',
    subject: 'Family Law',
    judges: [],
    summary:
      'Read down Section 6(a) of the Hindu Minority and Guardianship Act in light of Articles 14 and 15, interpreting "after" the father to include the father’s absence, indifference, or inability—not merely his death.',
    background:
      'A mother challenged a restrictive reading of the Hindu Minority and Guardianship Act that treated the father as the sole natural guardian during his lifetime and subordinated the mother’s guardianship.',
    legalIssues: [
      'How should "after" in Section 6(a) be interpreted, and can a mother act as natural guardian while the father is alive but absent or not caring for the child?',
    ],
    petitionerArguments: ['Subordinating the mother’s guardianship solely because the father is alive violates Articles 14 and 15 gender equality.'],
    respondentArguments: ['Statutory text of Section 6(a) placed the mother "after" the father.'],
    judgment:
      'The Supreme Court interpreted "after" to include the father’s absence from the care of the minor or inability/unwillingness to act, not merely the period after his death, keeping the child’s welfare paramount.',
    legalPrinciples: ['Gender Equality in Natural Guardianship', 'Paramountcy of Child’s Welfare', 'Harmonious Construction with Articles 14 & 15'],
    constitutionalArticles: ['Article 14', 'Article 15'],
    statutes: [
      {
        name: 'Hindu Minority and Guardianship Act, 1956',
        provisions: ['Section 6', 'Section 13'],
      },
      { name: 'Constitution of India', provisions: ['Article 14', 'Article 15'] },
    ],
    legalKeywords: ['Natural Guardianship', 'Gender Equality', 'Article 14', 'Article 15', 'Child Welfare', 'Section 6(a)'],
    constitutionalImpact: 'Advanced constitutional equality in Hindu guardianship law.',
    longTermImpact: 'Ensures mothers can act as natural guardians during the father’s lifetime in qualifying circumstances.',
    timeline: [{ year: '1999', event: 'Supreme Court reads down "after" in Section 6(a) HMGA.' }],
    relatedCases: ['vineeta-sharma-2020-family', 'shayara-bano-2017-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'shayara-bano-2017-family',
    canonicalKey: 'shayara-bano-2017',
    slug: 'shayara-bano-v-union-of-india-2017',
    title: 'Shayara Bano v. Union of India',
    year: 2017,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2017) 9 SCC 1',
    subject: 'Family Law',
    judges: [],
    summary:
      'By a 3:2 majority, set aside talaq-e-biddat (instant triple talaq) through differing concurring rationales including manifest arbitrariness under Article 14 and lack of legal sanction.',
    background:
      'Shayara Bano challenged talaq-e-biddat, or instant triple talaq, by which a husband purported to dissolve marriage through an irrevocable unilateral pronouncement.',
    legalIssues: [
      'Was instant triple talaq (talaq-e-biddat) legally valid and protected under Article 25 religious freedom?',
    ],
    petitionerArguments: ['Instant triple talaq is arbitrary, discriminatory under Articles 14, 15, and 21, and not an essential religious practice.'],
    respondentArguments: ['Personal law practices enjoyed constitutional protection under Article 25.'],
    judgment:
      'By a 3:2 majority, the Constitution Bench set aside talaq-e-biddat using distinct concurring rationales—manifest arbitrariness under Article 14 and lack of Quranic/statutory sanction. Parliament subsequently enacted the 2019 Act.',
    legalPrinciples: ['Invalidation of Talaq-e-Biddat (Instant Triple Talaq)', 'Manifest Arbitrariness under Article 14', 'Essential Religious Practices Test'],
    constitutionalArticles: ['Article 14', 'Article 15', 'Article 21', 'Article 25'],
    statutes: [
      { name: 'Constitution of India', provisions: ['Article 14', 'Article 15', 'Article 21', 'Article 25'] },
      { name: 'Subsequent Enactment', provisions: ['Muslim Women (Protection of Rights on Marriage) Act, 2019'] },
    ],
    legalKeywords: ['Triple Talaq', 'Talaq-e-Biddat', 'Article 14', 'Article 25', 'Manifest Arbitrariness', 'Shayara Bano'],
    constitutionalImpact: 'Landmark decision applying manifest arbitrariness under Article 14 to statutory/recognised personal law practices.',
    longTermImpact: 'Led to the Muslim Women (Protection of Rights on Marriage) Act, 2019.',
    timeline: [
      { year: '2017', event: 'Five-judge Bench strikes down instant triple talaq by 3:2 majority.' },
      { year: '2019', event: 'Parliament enacts Muslim Women (Protection of Rights on Marriage) Act, 2019.' },
    ],
    relatedCases: ['shah-bano-1985-family', 'githa-hariharan-1999-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vineeta-sharma-2020-family',
    canonicalKey: 'vineeta-sharma-2020',
    slug: 'vineeta-sharma-v-rakesh-sharma-2020',
    title: 'Vineeta Sharma v. Rakesh Sharma',
    year: 2020,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2020) 9 SCC 1',
    subject: 'Family Law',
    judges: [],
    summary:
      'Held that a daughter becomes a Mitakshara coparcener by birth in the same manner as a son under amended Section 6 of the Hindu Succession Act, regardless of whether her father was alive on 9 September 2005.',
    background:
      'Conflicting Supreme Court rulings (such as Prakash v. Phulavati) created uncertainty over whether a daughter could claim equal coparcenary rights under the 2005 Amendment if her father died prior to 9 September 2005.',
    legalIssues: [
      'Does a daughter become a coparcener by birth, and must her father have been alive on 9 September 2005?',
    ],
    petitionerArguments: ['Coparcenary right is conferred by birth under Section 6 and cannot depend on the father’s survival on the amendment date.'],
    respondentArguments: ['Amended Section 6 operated prospectively only between a living father and living daughter on 9 September 2005.'],
    judgment:
      'A three-judge Bench held that a daughter acquires coparcenary status by birth equal to a son; the father need not have been alive on 9 September 2005, subject to protected prior registered partitions and statutory conditions.',
    legalPrinciples: ['Equal Coparcenary Rights by Birth for Daughters', 'Resolution of Prakash v. Phulavati Conflict'],
    constitutionalArticles: ['Article 14', 'Article 15'],
    statutes: [
      { name: 'Hindu Succession Act, 1956', provisions: ['Section 6 (as substituted by the 2005 Amendment)'] },
      { name: 'Constitution of India', provisions: ['Article 14', 'Article 15'] },
    ],
    legalKeywords: ['Coparcenary', 'Daughters Inheritance', 'Hindu Succession Act', 'Section 6', 'Article 14', 'Vineeta Sharma'],
    constitutionalImpact: 'Delivered substantive gender equality in Hindu joint family property succession.',
    longTermImpact: 'Resolved nationwide litigation conflicts over retroactive birth-right coparcenary claims.',
    timeline: [
      { year: '2005', event: 'Hindu Succession (Amendment) Act, 2005 takes effect on 9 September 2005.' },
      { year: '2020', event: 'Supreme Court affirms daughter’s coparcenary right by birth irrespective of father’s survival.' },
    ],
    relatedCases: ['githa-hariharan-1999-family'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'rajnesh-neha-2021-family',
    canonicalKey: 'rajnesh-neha-2021',
    slug: 'rajnesh-v-neha-2021',
    title: 'Rajnesh v. Neha',
    year: 2021,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2021) 2 SCC 324',
    subject: 'Family Law',
    judges: [],
    summary:
      'Issued comprehensive nationwide guidelines on maintenance—mandating standardised affidavits of assets and liabilities, set-off across overlapping proceedings, and awarding maintenance generally from the application date.',
    background:
      'Multiple parallel maintenance proceedings under CrPC, HMA, HAMA, and the DV Act caused overlapping orders, delayed adjudication, and inconsistent income disclosures.',
    legalIssues: [
      'What uniform procedural guidelines should govern overlapping maintenance claims, income/asset disclosure, and effective dates of maintenance awards?',
    ],
    petitionerArguments: ['Lack of uniform disclosure norms enabled suppression of income or duplicative recovery.'],
    respondentArguments: ['Delays in litigation left claimants without timely financial support.'],
    judgment:
      'The Supreme Court laid down binding guidelines requiring detailed affidavits of assets and liabilities by both spouses, adjustment/set-off across parallel statutes, and awarding maintenance ordinarily from the date of application (while quantum remains fact-specific).',
    legalPrinciples: ['Uniform Maintenance Guidelines', 'Mandatory Affidavit of Assets & Liabilities', 'Set-Off Across Overlapping Statutes'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Maintenance Statutes',
        provisions: [
          'CrPC Section 125 (historical) / BNSS Section 144',
          'Hindu Marriage Act, 1955',
          'Hindu Adoptions and Maintenance Act, 1956',
          'Protection of Women from Domestic Violence Act, 2005',
          'Special Marriage Act, 1954',
        ],
      },
    ],
    legalKeywords: ['Maintenance Guidelines', 'Affidavit of Assets', 'Rajnesh v Neha', 'Section 125 CrPC', 'BNSS Section 144', 'DV Act'],
    constitutionalImpact: 'Harmonised procedural fairness and transparency across family courts nationwide.',
    longTermImpact: 'Everyday binding procedural authority in all Indian matrimonial maintenance disputes.',
    timeline: [{ year: '2021', event: 'Supreme Court issues comprehensive maintenance guidelines in Rajnesh v. Neha.' }],
    relatedCases: ['shah-bano-1985-family', 'chanmuniya-2010-crpc'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];

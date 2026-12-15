export type MonographSection = 'overview' | 'biography' | 'governance' | 'diplomacy' | 'honors';

export interface ArchivalPhoto {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  credit: string;
  objectPosition?: string;
}

export const ARCHIVE_PHOTOS: Record<
  'officialPortrait' | 'gujaratCm' | 'redFort' | 'unAssembly' | 'g20Summit',
  ArchivalPhoto
> = {
  officialPortrait: {
    src: '/src/assets/images/modi_official_portrait.jpg',
    alt: 'Official portrait of Narendra Modi, Prime Minister of India, in front of the national flag',
    figureNumber: 'Fig. 01',
    caption: 'Official portrait of Narendra Damodardas Modi, 14th Prime Minister of the Republic of India.',
    credit: 'Press Information Bureau / GODL-India · 164 KB',
    objectPosition: 'object-[center_18%]',
  },
  gujaratCm: {
    src: '/src/assets/images/modi_gujarat_cm.jpg',
    alt: 'Portrait photograph of Narendra Modi during his tenure as Chief Minister of Gujarat',
    figureNumber: 'Fig. 02',
    caption: 'Narendra Modi during his tenure as the 14th Chief Minister of Gujarat (2001–2014).',
    credit: 'Wikimedia Commons (CC BY 2.0) · 121 KB',
    objectPosition: 'object-[center_15%]',
  },
  redFort: {
    src: '/src/assets/images/modi_red_fort.jpg',
    alt: 'Prime Minister Narendra Modi waving from the ramparts of the Red Fort in New Delhi on Independence Day',
    figureNumber: 'Fig. 03',
    caption: 'Addressing citizens from the ramparts of the Red Fort in New Delhi on Independence Day.',
    credit: 'Press Information Bureau / GODL-India · 161 KB',
    objectPosition: 'object-[center_20%]',
  },
  unAssembly: {
    src: '/src/assets/images/modi_un_assembly.jpg',
    alt: 'Prime Minister Narendra Modi speaking at the podium of the 69th United Nations General Assembly in New York',
    figureNumber: 'Fig. 04',
    caption: 'Addressing the 69th Session of the United Nations General Assembly in New York (September 2014).',
    credit: 'Press Information Bureau / GODL-India · 164 KB',
    objectPosition: 'object-[center_18%]',
  },
  g20Summit: {
    src: '/src/assets/images/modi_g20_summit.jpg',
    alt: 'Prime Minister Narendra Modi greeting the President of the African Union during the 2023 G20 New Delhi Summit',
    figureNumber: 'Fig. 05',
    caption: 'Welcoming the African Union as a permanent member of the G20 during India’s 2023 New Delhi Presidency.',
    credit: 'Press Information Bureau / GODL-India · 158 KB',
    objectPosition: 'object-center',
  },
};

export interface QuickFact {
  label: string;
  value: string;
  detail: string;
}

export const LEDGER_FACTS: QuickFact[] = [
  {
    label: 'Born',
    value: '17 Sept 1950',
    detail: 'Vadnagar, Mehsana district, Gujarat',
  },
  {
    label: 'Chief Minister of Gujarat',
    value: '2001 – 2014',
    detail: '14th Chief Minister across four terms',
  },
  {
    label: 'Prime Minister of India',
    value: '2014 – Present',
    detail: '14th Prime Minister · Sworn in for 3rd term on 9 June 2024',
  },
  {
    label: 'Parliamentary Seat',
    value: 'Varanasi',
    detail: 'Lok Sabha MP, Uttar Pradesh (2014, 2019, 2024)',
  },
];

export interface ProfileAccessionItem {
  term: string;
  value: string;
}

export const PROFILE_ACCESSION: ProfileAccessionItem[] = [
  { term: 'Full Name', value: 'Narendra Damodardas Modi' },
  { term: 'Date of Birth', value: 'September 17, 1950' },
  { term: 'Birthplace', value: 'Vadnagar, Bombay State (now Gujarat), India' },
  { term: 'Parents', value: 'Damodardas Mulchand Modi & Hiraben Modi' },
  { term: 'Education', value: 'B.A. (University of Delhi, SOL); M.A. Political Science (Gujarat University, external)' },
  { term: 'Political Party', value: 'Bharatiya Janata Party (BJP)' },
  { term: 'Constituency', value: 'Varanasi, Uttar Pradesh (Lok Sabha)' },
  { term: 'Current Office', value: '14th Prime Minister of India (since May 26, 2014)' },
  { term: 'Previous Office', value: '14th Chief Minister of Gujarat (Oct 7, 2001 – May 22, 2014)' },
];

export interface BioSection {
  id: string;
  index: string;
  period: string;
  title: string;
  sourceNote: string;
  paragraphs: string[];
}

export const BIOGRAPHY_SECTIONS: BioSection[] = [
  {
    id: 'early-life',
    index: '01',
    period: '1950 – 1978',
    title: 'Early Life in Vadnagar & Education',
    sourceNote: 'Sources: PMO India, Encyclopaedia Britannica, Wikipedia',
    paragraphs: [
      'Born on September 17, 1950, in Vadnagar in Mehsana district of present-day Gujarat to Damodardas Mulchand Modi and Hiraben Modi, Narendra Modi is the first Prime Minister of India born after Independence in 1947. Growing up in a modest household, he assisted his family’s tea stall near Vadnagar railway station during his youth.',
      'As an external student, he earned a Bachelor of Arts degree in political science from the School of Open Learning at the University of Delhi, followed by a Master of Arts degree in political science from Gujarat University.',
    ],
  },
  {
    id: 'organization',
    index: '02',
    period: '1971 – 2001',
    title: 'Organizational Work in the RSS & BJP',
    sourceNote: 'Sources: Encyclopaedia Britannica, Bharatiya Janata Party Archives',
    paragraphs: [
      'Introduced to the Rashtriya Swayamsevak Sangh (RSS) in his youth, Modi became a full-time volunteer (pracharak) in 1971. In 1985–1987, the RSS assigned him to the Bharatiya Janata Party (BJP), where he rose through state and national organizational roles.',
      'During the 1990s, he helped coordinate party campaigns in Gujarat and later served as BJP National General Secretary in New Delhi, managing organizational strategy across several northern Indian states.',
    ],
  },
  {
    id: 'gujarat',
    index: '03',
    period: '2001 – 2014',
    title: 'Chief Minister of Gujarat',
    sourceNote: 'Sources: Encyclopaedia Britannica, Supreme Court of India records, Wikipedia',
    paragraphs: [
      'Appointed the 14th Chief Minister of Gujarat on October 7, 2001, following the Kutch earthquake reconstruction crisis, Modi led the BJP to consecutive state assembly victories in 2002, 2007, and 2012. His administration promoted industrial investment through the biennial Vibrant Gujarat summits, road and power infrastructure, and agricultural water initiatives.',
      'His early tenure was also marked by intense national and international scrutiny surrounding the 2002 Gujarat communal riots. Critics accused the state administration of failing to halt the violence promptly, while a Supreme Court-appointed Special Investigation Team (SIT) later found no prosecutable evidence of criminal complicity against him—a finding upheld by the Supreme Court of India in 2022.',
    ],
  },
  {
    id: 'prime-minister',
    index: '04',
    period: '2014 – Present',
    title: 'Prime Minister of India (Three Consecutive Terms)',
    sourceNote: 'Sources: Election Commission of India, Lok Sabha Secretariat, PMO India',
    paragraphs: [
      'Leading the BJP to 282 seats in the 2014 Lok Sabha election—the first single-party parliamentary majority since 1984—Modi was sworn in as India’s 14th Prime Minister on May 26, 2014. He secured a larger mandate in 2019 with 303 BJP seats and returned for a third consecutive term on June 9, 2024, heading the National Democratic Alliance (NDA) coalition with 293 seats (240 for the BJP).',
      'Across three terms, his premiership has been defined by digital public infrastructure, unified indirect tax reform (GST), welfare delivery programs, transport and renewable energy expansion, and assertive multilateral diplomacy, alongside sustained public debate over economic formalization, unemployment, federalism, and democratic institutions.',
    ],
  },
];

export type ChronologyTag = 'all' | 'early' | 'gujarat' | 'national';

export interface ChronologyEntry {
  year: string;
  tag: 'early' | 'gujarat' | 'national';
  event: string;
  detail: string;
}

export const CHRONOLOGY: ChronologyEntry[] = [
  {
    year: '1950',
    tag: 'early',
    event: 'Birth in Vadnagar, Gujarat',
    detail: 'Born September 17 to Damodardas Mulchand Modi and Hiraben Modi in Mehsana district.',
  },
  {
    year: '1971',
    tag: 'early',
    event: 'Full-Time RSS Pracharak',
    detail: 'Becomes a full-time volunteer organizer with the Rashtriya Swayamsevak Sangh in Gujarat.',
  },
  {
    year: '1987',
    tag: 'early',
    event: 'Entry into Bharatiya Janata Party (BJP)',
    detail: 'Transitions to mainstream party organization in Gujarat, rising to National General Secretary in the 1990s.',
  },
  {
    year: '2001',
    tag: 'gujarat',
    event: 'Sworn in as 14th Chief Minister of Gujarat',
    detail: 'Assumes office on October 7, 2001, succeeding Keshubhai Patel during Kutch earthquake recovery.',
  },
  {
    year: '2002–2012',
    tag: 'gujarat',
    event: 'Three Consecutive Assembly Mandates',
    detail: 'Wins state elections in 2002, 2007, and 2012; launches Vibrant Gujarat investor summits while navigating intense scrutiny over the 2002 riots.',
  },
  {
    year: '2014',
    tag: 'national',
    event: 'Sworn in as 14th Prime Minister of India',
    detail: 'Takes oath on May 26, 2014, after the BJP wins 282 Lok Sabha seats; launches Jan Dhan, Swachh Bharat, and Make in India.',
  },
  {
    year: '2016–2017',
    tag: 'national',
    event: 'UPI, Demonetisation & Goods and Services Tax',
    detail: 'Unified Payments Interface launches (2016), high-denomination banknotes are demonetised (Nov 2016), and GST takes effect (July 2017).',
  },
  {
    year: '2019',
    tag: 'national',
    event: 'Re-election for Second Term',
    detail: 'Sworn in on May 30, 2019, after the BJP wins 303 seats in the 17th Lok Sabha general election.',
  },
  {
    year: '2023',
    tag: 'national',
    event: 'G20 New Delhi Presidency',
    detail: 'Chairs the 18th G20 Summit in New Delhi, where the African Union is admitted as a permanent G20 member.',
  },
  {
    year: '2024',
    tag: 'national',
    event: 'Sworn in for Third Consecutive Term',
    detail: 'Takes oath on June 9, 2024, leading the NDA coalition (293 Lok Sabha seats; BJP 240 seats) after the 18th Lok Sabha elections.',
  },
];

export type PolicyCategory = 'all' | 'digital' | 'welfare' | 'economy' | 'infrastructure';

export interface PolicyInitiative {
  id: string;
  name: string;
  year: string;
  category: 'digital' | 'welfare' | 'economy' | 'infrastructure';
  categoryLabel: string;
  ministry: string;
  objective: string;
  reportedOutcomes: string;
  documentedDebate: string;
}

export const POLICY_INITIATIVES: PolicyInitiative[] = [
  {
    id: 'digital-india-upi',
    name: 'Digital India & Unified Payments Interface (UPI)',
    year: '2015–2016',
    category: 'digital',
    categoryLabel: 'Digital & Finance',
    ministry: 'MeitY & National Payments Corporation of India (NPCI)',
    objective: 'Expand broadband connectivity, digital governance services, and open real-time interoperable digital payments.',
    reportedOutcomes: 'According to PIB and NPCI data, UPI scaled to billions of monthly transactions, making India one of the largest real-time digital payment ecosystems globally.',
    documentedDebate: 'Independent researchers and civil-society groups have noted connectivity gaps in remote regions and raised privacy and exclusion concerns when welfare depends on biometric authentication.',
  },
  {
    id: 'jan-dhan',
    name: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
    year: '2014',
    category: 'digital',
    categoryLabel: 'Digital & Finance',
    ministry: 'Ministry of Finance',
    objective: 'Provide universal household access to zero-balance bank accounts, RuPay debit cards, and direct benefit transfers.',
    reportedOutcomes: 'Official Ministry of Finance figures report hundreds of millions of newly opened bank accounts, expanding formal banking access for previously unbanked households.',
    documentedDebate: 'Economists and field audits have pointed to periods of dormant accounts, low average balances in some rural areas, and uneven credit access.',
  },
  {
    id: 'swachh-bharat',
    name: 'Swachh Bharat Abhiyan (Clean India Mission)',
    year: '2014',
    category: 'welfare',
    categoryLabel: 'Social Welfare',
    ministry: 'Ministry of Jal Shakti & Ministry of Housing and Urban Affairs',
    objective: 'Eliminate open defecation, expand household and community toilet construction, and improve municipal waste management.',
    reportedOutcomes: 'Government records document widespread rural sanitation coverage and earned international recognition including the 2019 Global Goalkeeper Award from the Gates Foundation.',
    documentedDebate: 'Independent social audits and health surveys have highlighted regional gaps in consistent toilet usage, water availability, and urban solid-waste processing.',
  },
  {
    id: 'gst',
    name: 'Goods and Services Tax (GST)',
    year: '2017',
    category: 'economy',
    categoryLabel: 'Economy & Tax',
    ministry: 'Ministry of Finance & GST Council',
    objective: 'Replace multiple overlapping central and state indirect taxes with a unified national destination-based value-added tax.',
    reportedOutcomes: 'Supporters and official tax data highlight unified interstate logistics, a broader formal taxpayer base, and rising gross monthly GST revenues.',
    documentedDebate: 'Critics and small-business associations note that multi-slab tax rates and frequent compliance filings created administrative burdens for MSMEs and raised debates over states’ fiscal autonomy.',
  },
  {
    id: 'make-in-india',
    name: 'Make in India & Production-Linked Incentives',
    year: '2014 / 2020',
    category: 'economy',
    categoryLabel: 'Economy & Tax',
    ministry: 'Department for Promotion of Industry and Internal Trade (DPIIT)',
    objective: 'Attract foreign direct investment, strengthen domestic manufacturing across electronics, defense, and autos, and support job creation.',
    reportedOutcomes: 'Government reports cite significant expansion in mobile-phone assembly, defense manufacturing, and headline FDI inflows.',
    documentedDebate: 'Economists observe that manufacturing’s overall share of GDP remained below initial target levels and youth employment growth remains a central policy debate.',
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat (PM-JAY)',
    year: '2018',
    category: 'welfare',
    categoryLabel: 'Social Welfare',
    ministry: 'Ministry of Health and Family Welfare / National Health Authority',
    objective: 'Provide publicly funded secondary and tertiary hospitalization coverage of up to ₹5 lakh per eligible low-income family annually.',
    reportedOutcomes: 'Official NHA data records tens of millions of authorized hospital admissions and expanded Health and Wellness Centres across rural districts.',
    documentedDebate: 'Public health analysts point to uneven private-hospital participation across states, out-of-pocket outpatient costs, and the need for stronger primary healthcare staffing.',
  },
  {
    id: 'ujjwala',
    name: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    year: '2016',
    category: 'welfare',
    categoryLabel: 'Social Welfare',
    ministry: 'Ministry of Petroleum and Natural Gas',
    objective: 'Provide subsidized liquefied petroleum gas (LPG) cooking connections to women in low-income households to reduce indoor smoke exposure.',
    reportedOutcomes: 'Official records document over 10 crore connections issued nationwide, broadening clean-fuel access in rural India.',
    documentedDebate: 'Independent energy studies note that cylinder refill affordability remained a challenge for lower-income families during periods of higher LPG prices.',
  },
  {
    id: 'infrastructure-energy',
    name: 'National Infrastructure, Vande Bharat & Clean Energy',
    year: '2015–2024',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    ministry: 'MoRTH, Ministry of Railways & MNRE',
    objective: 'Modernize national highways, railway corridors (including semi-high-speed Vande Bharat trains), airports, and solar/renewable power capacity.',
    reportedOutcomes: 'Official statistics highlight rapid national highway expansion, broad-gauge rail electrification, and major growth in installed solar generation capacity.',
    documentedDebate: 'Urban planners and environmental researchers emphasize balancing capital-intensive projects with local public transit, rail safety upgrades, and ecological impact assessments.',
  },
];

export interface ElectionRecord {
  year: string;
  lokSabha: string;
  bjpSeats: string;
  ndaSeats: string;
  outcome: string;
}

export const ELECTORAL_RECORD: ElectionRecord[] = [
  {
    year: '2014',
    lokSabha: '16th Lok Sabha',
    bjpSeats: '282 / 543',
    ndaSeats: '336 / 543',
    outcome: 'First single-party parliamentary majority since 1984; sworn in May 26, 2014.',
  },
  {
    year: '2019',
    lokSabha: '17th Lok Sabha',
    bjpSeats: '303 / 543',
    ndaSeats: '353 / 543',
    outcome: 'Expanded single-party parliamentary majority; sworn in May 30, 2019.',
  },
  {
    year: '2024',
    lokSabha: '18th Lok Sabha',
    bjpSeats: '240 / 543',
    ndaSeats: '293 / 543',
    outcome: 'NDA coalition majority; sworn in for a third consecutive term on June 9, 2024.',
  },
];

export interface DiplomaticPillar {
  index: string;
  title: string;
  scope: string;
  summary: string;
}

export const DIPLOMACY_PILLARS: DiplomaticPillar[] = [
  {
    index: '01',
    title: 'G20 New Delhi Presidency & Global South Voice',
    scope: 'Multilateral Diplomacy · 2023',
    summary:
      'Under India’s 2023 G20 Presidency themed “Vasudhaiva Kutumbakam” (One Earth, One Family, One Future), leaders adopted the New Delhi Leaders’ Declaration and admitted the African Union as a permanent G20 member.',
  },
  {
    index: '02',
    title: 'Neighbourhood First & Strategic Multi-Alignment',
    scope: 'Regional & Global Partnerships',
    summary:
      'India’s foreign policy has balanced strategic partnerships with the United States, France, Japan, and Australia (including the Quad) alongside longstanding ties with Russia, West Asia, and ASEAN nations.',
  },
  {
    index: '03',
    title: 'Climate Diplomacy & International Solar Alliance',
    scope: 'UN & Environmental Initiatives',
    summary:
      'Co-founded with France at COP21 in 2015, the International Solar Alliance (ISA) and the Coalition for Disaster Resilient Infrastructure (CDRI) became flagship multilateral platforms led from India.',
  },
  {
    index: '04',
    title: 'Cultural & Diaspora Engagement',
    scope: 'UN General Assembly & Global Outreach',
    summary:
      'Following his September 2014 address at the 69th UN General Assembly, the United Nations proclaimed June 21 as the International Day of Yoga, alongside expanded engagement with the Indian diaspora worldwide.',
  },
];

export type HonorCategory = 'all' | 'state' | 'global';

export interface InternationalHonor {
  year: string;
  honor: string;
  conferredBy: string;
  category: 'state' | 'global';
  note: string;
}

export const INTERNATIONAL_HONORS: InternationalHonor[] = [
  {
    year: '2024',
    honor: 'Order of St. Andrew the Apostle',
    conferredBy: 'Russian Federation',
    category: 'state',
    note: 'Russia’s highest state decoration, formally presented during his July 2024 visit to Moscow (announced 2019).',
  },
  {
    year: '2024',
    honor: 'Order of the Druk Gyalpo (Dragon King)',
    conferredBy: 'Kingdom of Bhutan',
    category: 'state',
    note: 'Bhutan’s highest civilian decoration, conferred in March 2024 in Thimphu.',
  },
  {
    year: '2023',
    honor: 'Grand Cross of the Legion of Honour',
    conferredBy: 'French Republic',
    category: 'state',
    note: 'France’s highest civilian and military order, conferred by President Emmanuel Macron in Paris.',
  },
  {
    year: '2023',
    honor: 'Order of the Nile',
    conferredBy: 'Arab Republic of Egypt',
    category: 'state',
    note: 'Egypt’s highest state honor, presented by President Abdel Fattah el-Sisi in Cairo.',
  },
  {
    year: '2023',
    honor: 'Companion of the Order of Fiji & Order of Logohu',
    conferredBy: 'Fiji & Papua New Guinea',
    category: 'state',
    note: 'Highest national honors conferred during the FIPIC III Summit in May 2023.',
  },
  {
    year: '2020',
    honor: 'Legion of Merit (Degree Chief Commander)',
    conferredBy: 'United States of America',
    category: 'state',
    note: 'Awarded for strengthening the India–United States strategic partnership.',
  },
  {
    year: '2019',
    honor: 'Order of Zayed',
    conferredBy: 'United Arab Emirates',
    category: 'state',
    note: 'The UAE’s highest civilian decoration, recognizing bilateral economic and diplomatic ties.',
  },
  {
    year: '2019',
    honor: 'Global Goalkeeper Award',
    conferredBy: 'Bill & Melinda Gates Foundation',
    category: 'global',
    note: 'Recognized the sanitation scale of the Swachh Bharat Abhiyan during the UN General Assembly week.',
  },
  {
    year: '2018',
    honor: 'Champions of the Earth Award',
    conferredBy: 'United Nations Environment Programme (UNEP)',
    category: 'global',
    note: 'Jointly awarded in the Policy Leadership category for pioneering the International Solar Alliance.',
  },
  {
    year: '2018',
    honor: 'Grand Collar of the State of Palestine',
    conferredBy: 'State of Palestine',
    category: 'state',
    note: 'Palestine’s highest honor awarded to foreign dignitaries.',
  },
  {
    year: '2016',
    honor: 'Order of Abdulaziz Al Saud',
    conferredBy: 'Kingdom of Saudi Arabia',
    category: 'state',
    note: 'Saudi Arabia’s highest honor conferred upon non-Muslim dignitaries, presented in Riyadh.',
  },
];

export const VERIFIED_SOURCES = [
  {
    title: 'Prime Minister’s Office (PMO India) & Press Information Bureau (PIB)',
    detail: 'Official biographical dates, government initiative records, and open-licensed GODL-India photographs (optimized between 121 KB and 164 KB).',
  },
  {
    title: 'Election Commission of India & Lok Sabha Secretariat',
    detail: 'Verified parliamentary seat tallies for the 16th (2014), 17th (2019), and 18th (2024) Lok Sabha general elections and Varanasi constituency records.',
  },
  {
    title: 'Encyclopaedia Britannica & Wikipedia Biographical Records',
    detail: 'Cross-referenced chronology of early life in Vadnagar, Gujarat Chief Ministership (2001–2014), international state honors, and public policy assessments.',
  },
  {
    title: 'Independent Economic & Social Policy Research',
    detail: 'Balanced documentation of public debate concerning GST compliance, informal-sector impacts, digital inclusion, and social audit findings.',
  },
];

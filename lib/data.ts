// VIVE Platform — Mock Data & Types

export type PropertyType = 'HDB' | 'EC' | 'Condo' | 'Landed';
export type Tenure = 'Freehold' | '99-year leasehold' | '999-year leasehold';
export type AgentStatus = 'Active' | 'Suspended' | 'Expired';

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  location: string;
  district: number;
  price: number;
  size: number; // sqft
  bedrooms: number;
  bathrooms: number;
  tenure: Tenure;
  developer?: string;
  topDate?: string;
  features: string[];
  monthlyMaintenance: number;
  propertyTax: number; // annual
  lastTransacted: number;
  description: string;
}

export interface BankRate {
  bank: string;
  product: string;
  type: 'Fixed' | 'Floating' | 'Board';
  year1: number;
  year2: number;
  year3: number;
  afterLock: number;
  minLoan: number;
  lockIn: number;
  notes: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: 'Financing' | 'HDB' | 'Legal' | 'Taxes' | 'General';
}

export interface EcosystemPartner {
  id: string;
  name: string;
  category: 'Loan' | 'Renovation' | 'Mover' | 'Legal';
  description: string;
  phone: string;
  website: string;
  rating: number;
  reviews: number;
  isPremium: boolean;
}

export interface Agent {
  id: string;
  name: string;
  ceaNumber: string;
  agency: string;
  status: AgentStatus;
  registrationDate: string;
  expiryDate: string;
  phone: string;
}

export interface BuyerProfile {
  income: number;
  cpfOA: number;
  locationPrefs: string[];
  familySize: number;
  monthlyDebts: number;
  propertyTypes: string[];
  citizenship: 'SC' | 'SPR' | 'Foreigner';
}

// ── Properties ──────────────────────────────────────────────────────────────

export const properties: Property[] = [
  {
    id: '1',
    name: 'Pinnacle@Duxton',
    type: 'HDB',
    location: 'Tanjong Pagar, Central',
    district: 2,
    price: 820000,
    size: 980,
    bedrooms: 4,
    bathrooms: 2,
    tenure: '99-year leasehold',
    features: ['Tanjong Pagar MRT 5 min', 'Sky gardens 26F & 50F', 'CBD proximity', 'Heritage precinct'],
    monthlyMaintenance: 85,
    propertyTax: 1200,
    lastTransacted: 810000,
    description: "Iconic HDB landmark in Tanjong Pagar — one of Singapore's most coveted public housing addresses with panoramic city views and sky gardens.",
  },
  {
    id: '2',
    name: 'Tampines GreenVale',
    type: 'HDB',
    location: 'Tampines, East',
    district: 18,
    price: 450000,
    size: 1100,
    bedrooms: 4,
    bathrooms: 2,
    tenure: '99-year leasehold',
    features: ['Tampines MRT nearby', 'Top-ranked schools', 'Tampines Mall 10 min', 'Mature estate amenities'],
    monthlyMaintenance: 65,
    propertyTax: 600,
    lastTransacted: 442000,
    description: 'Spacious 4-room HDB flat in the mature Tampines estate, well-served by schools, shopping, and public transport.',
  },
  {
    id: '3',
    name: 'Jurong West HDB',
    type: 'HDB',
    location: 'Jurong West, West',
    district: 22,
    price: 380000,
    size: 1050,
    bedrooms: 4,
    bathrooms: 2,
    tenure: '99-year leasehold',
    features: ['Jurong West MRT nearby', 'Lakeside District growth area', 'Affordable entry price', 'Good school clusters'],
    monthlyMaintenance: 55,
    propertyTax: 480,
    lastTransacted: 372000,
    description: 'Affordable 4-room HDB flat in the rising Jurong Lake District precinct, ideal for young families seeking value.',
  },
  {
    id: '4',
    name: 'Parc Canberra',
    type: 'EC',
    location: 'Canberra, North',
    district: 27,
    price: 950000,
    size: 1044,
    bedrooms: 3,
    bathrooms: 2,
    tenure: '99-year leasehold',
    developer: 'Hoi Hup Realty',
    topDate: '2022',
    features: ['Full condo facilities', '50m lap pool', 'Gym & function rooms', 'Canberra MRT 5 min'],
    monthlyMaintenance: 350,
    propertyTax: 1800,
    lastTransacted: 935000,
    description: 'Resort-style Executive Condominium in North Singapore offering full facilities at an accessible price point.',
  },
  {
    id: '5',
    name: 'Rivercove Residences',
    type: 'EC',
    location: 'Sengkang, North-East',
    district: 19,
    price: 880000,
    size: 958,
    bedrooms: 3,
    bathrooms: 2,
    tenure: '99-year leasehold',
    developer: 'Hoi Hup Realty & Sunway',
    topDate: '2020',
    features: ['Punggol LRT nearby', 'Waterway views', 'Smart home features', 'Tennis court & BBQ'],
    monthlyMaintenance: 320,
    propertyTax: 1600,
    lastTransacted: 870000,
    description: 'Waterfront EC living in Sengkang with smart home technology and comprehensive condominium facilities.',
  },
  {
    id: '6',
    name: 'Waterway Ridges',
    type: 'EC',
    location: 'Punggol, North-East',
    district: 19,
    price: 780000,
    size: 904,
    bedrooms: 3,
    bathrooms: 2,
    tenure: '99-year leasehold',
    developer: 'Qingjian Realty',
    topDate: '2021',
    features: ['Punggol Waterway Park', 'LRT 3 min walk', 'Green corridor access', 'Smart hub facilities'],
    monthlyMaintenance: 290,
    propertyTax: 1400,
    lastTransacted: 765000,
    description: 'Eco-friendly EC beside the scenic Punggol Waterway, offering sustainable living with nature at your doorstep.',
  },
  {
    id: '7',
    name: 'The Tre Ver',
    type: 'Condo',
    location: 'Potong Pasir, Central',
    district: 13,
    price: 1380000,
    size: 797,
    bedrooms: 2,
    bathrooms: 2,
    tenure: '99-year leasehold',
    developer: 'UOL Group & Singland',
    topDate: '2022',
    features: ['Potong Pasir MRT 3 min', 'Kallang River views', 'Infinity pool', 'Concierge service'],
    monthlyMaintenance: 480,
    propertyTax: 4200,
    lastTransacted: 1350000,
    description: 'Luxury riverside condominium at Potong Pasir with stunning Kallang River views and premium finishes throughout.',
  },
  {
    id: '8',
    name: 'Parc Esta',
    type: 'Condo',
    location: 'Eunos, East',
    district: 14,
    price: 1250000,
    size: 700,
    bedrooms: 2,
    bathrooms: 2,
    tenure: '99-year leasehold',
    developer: 'MCL Land',
    topDate: '2022',
    features: ['Eunos MRT 5 min', 'East-West Line access', 'Heritage precinct', '200m jogging trail'],
    monthlyMaintenance: 420,
    propertyTax: 3800,
    lastTransacted: 1230000,
    description: 'Heritage-inspired condominium in vibrant Eunos with excellent East-West line connectivity and lifestyle amenities.',
  },
  {
    id: '9',
    name: 'One Holland Village Residences',
    type: 'Condo',
    location: 'Holland Village, Core Central',
    district: 10,
    price: 2650000,
    size: 1012,
    bedrooms: 2,
    bathrooms: 2,
    tenure: 'Freehold',
    developer: 'Far East Organization',
    topDate: '2024',
    features: ['Holland Village MRT', 'Integrated lifestyle destination', 'Premier dining & retail', 'Freehold tenure'],
    monthlyMaintenance: 750,
    propertyTax: 10800,
    lastTransacted: 2600000,
    description: 'Premium freehold residences integrated with the iconic Holland Village — Singapore\'s most vibrant lifestyle destination.',
  },
  {
    id: '10',
    name: 'Semi-D at Binjai Rise',
    type: 'Landed',
    location: 'Bukit Timah, Core Central',
    district: 11,
    price: 6800000,
    size: 3200,
    bedrooms: 5,
    bathrooms: 4,
    tenure: 'Freehold',
    features: ['Freehold land title', 'Private pool', 'Double car porch', 'Top school cluster', 'Nature reserve proximity'],
    monthlyMaintenance: 0,
    propertyTax: 28000,
    lastTransacted: 6500000,
    description: 'Exclusive freehold semi-detached in coveted Bukit Timah, surrounded by Singapore\'s top schools and lush nature reserves.',
  },
];

// ── Bank Rates (2026) ────────────────────────────────────────────────────────

export const bankRates: BankRate[] = [
  {
    bank: 'DBS',
    product: 'DBS Fixed 3-Year Package',
    type: 'Fixed',
    year1: 2.75,
    year2: 2.75,
    year3: 2.75,
    afterLock: 4.25,
    minLoan: 100000,
    lockIn: 3,
    notes: 'Free fire insurance in Y1. Early repayment penalty 1.5% within lock-in period.',
  },
  {
    bank: 'DBS',
    product: 'DBS SORA Floating Package',
    type: 'Floating',
    year1: 3.35,
    year2: 3.35,
    year3: 3.35,
    afterLock: 3.35,
    minLoan: 100000,
    lockIn: 0,
    notes: '3M SORA + 0.85% spread. No lock-in period. Rates reviewed quarterly.',
  },
  {
    bank: 'OCBC',
    product: 'OCBC Fixed 2-Year Package',
    type: 'Fixed',
    year1: 2.68,
    year2: 2.68,
    year3: 3.20,
    afterLock: 4.18,
    minLoan: 100000,
    lockIn: 2,
    notes: 'Legal subsidy S$2,000 for new purchases. Clawback if refinanced within 3 years.',
  },
  {
    bank: 'OCBC',
    product: 'OCBC SORA-OBR Package',
    type: 'Floating',
    year1: 3.28,
    year2: 3.28,
    year3: 3.28,
    afterLock: 3.28,
    minLoan: 100000,
    lockIn: 0,
    notes: '3M SORA + 0.78% spread. No lock-in. Rates adjusted every 3 months.',
  },
  {
    bank: 'UOB',
    product: 'UOB Fixed 2-Year Package',
    type: 'Fixed',
    year1: 2.70,
    year2: 2.70,
    year3: 3.15,
    afterLock: 4.20,
    minLoan: 200000,
    lockIn: 2,
    notes: 'Private residential only. Cashback S$1,500 upon full loan drawdown.',
  },
  {
    bank: 'UOB',
    product: 'UOB SORA Package',
    type: 'Floating',
    year1: 3.30,
    year2: 3.30,
    year3: 3.30,
    afterLock: 3.30,
    minLoan: 200000,
    lockIn: 0,
    notes: '3M SORA + 0.80% spread. Interest rate floor of 0.5%. No lock-in period.',
  },
  {
    bank: 'HDB',
    product: 'HDB Concessionary Loan',
    type: 'Board',
    year1: 2.60,
    year2: 2.60,
    year3: 2.60,
    afterLock: 2.60,
    minLoan: 50000,
    lockIn: 0,
    notes: 'CPF OA rate + 0.1% = 2.6% p.a. For eligible HDB buyers only. LTV up to 80%. No lock-in.',
  },
];

// ── Glossary ─────────────────────────────────────────────────────────────────

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'ABSD',
    definition: 'Additional Buyer\'s Stamp Duty — an extra stamp duty payable when purchasing residential property. Singapore Citizens buying their first home pay 0% ABSD. PRs buying their first home pay 5%. Foreigners pay 60%. Second property onwards incurs higher rates.',
    category: 'Taxes',
  },
  {
    term: 'BSD',
    definition: 'Buyer\'s Stamp Duty — a mandatory tax on all property purchases. Calculated on the higher of purchase price or market value: 1% on first S$180k; 2% on next S$180k; 3% on next S$640k; 4% on next S$500k; 5% on next S$1M; 6% on the remainder.',
    category: 'Taxes',
  },
  {
    term: 'BTO',
    definition: 'Build-To-Order — HDB\'s main mode of flat sales where flats are built only after sufficient applications are received. Prices are subsidised below market value. Allocation is by ballot. Waiting time is typically 3–5 years.',
    category: 'HDB',
  },
  {
    term: 'CEA',
    definition: 'Council for Estate Agencies — the statutory board that licenses and regulates real estate agencies and salespersons in Singapore. All property agents must be registered with CEA. Verify any agent\'s credentials at the CEA Public Register.',
    category: 'General',
  },
  {
    term: 'Conveyancing',
    definition: 'The legal process of transferring property ownership from seller to buyer. Must be handled by a licensed Singapore solicitor. Typical costs: S$2,000–S$3,500 for HDB; S$3,000–S$5,000 for private property.',
    category: 'Legal',
  },
  {
    term: 'CPF OA',
    definition: 'CPF Ordinary Account — one of three CPF accounts earning a minimum 2.5% p.a. OA funds can be used for housing (HDB or private), education, and approved investments. Withdrawal for property reduces retirement savings.',
    category: 'Financing',
  },
  {
    term: 'CPF Housing Grant',
    definition: 'Government subsidy for eligible HDB flat buyers. Key grants: Enhanced CPF Housing Grant (EHG) up to S$120,000 based on income; Family Grant up to S$50,000; Proximity Housing Grant (PHG) up to S$30,000 for living near parents.',
    category: 'HDB',
  },
  {
    term: 'EC',
    definition: 'Executive Condominium — a public-private housing hybrid with HDB eligibility conditions and a 5-year Minimum Occupation Period (MOP). After 10 years, ECs become fully privatised. Priced between HDB and private condos.',
    category: 'General',
  },
  {
    term: 'En Bloc',
    definition: 'Collective sale — majority of owners in a development agree to sell the entire site to a developer. Requires 80% consent (by share value and strata area) for buildings ≤10 years old, or 80% for older ones under the Land Titles (Strata) Act.',
    category: 'General',
  },
  {
    term: 'HDB',
    definition: 'Housing & Development Board — Singapore\'s public housing authority. Over 80% of Singapore residents live in HDB flats. HDB administers flat sales, eligibility rules, CPF housing grants, and enforces occupation requirements.',
    category: 'HDB',
  },
  {
    term: 'HFE',
    definition: 'HDB Flat Eligibility Letter — confirms buyer eligibility to purchase an HDB flat and the applicable CPF grants. Required before submitting a flat application. Valid for 9 months. Apply through the HDB Flat Portal.',
    category: 'HDB',
  },
  {
    term: 'In-Principle Approval (IPA)',
    definition: 'A letter from a bank indicating the maximum loan amount it will lend, subject to final approval. IPA is not binding but helps buyers know their budget before making offers. Typically valid for 30 days.',
    category: 'Financing',
  },
  {
    term: 'IRAS',
    definition: 'Inland Revenue Authority of Singapore — administers all tax laws including stamp duty on property transactions, annual property tax, and income tax on rental income. Stamp duty must be paid within 14 days of signing the agreement.',
    category: 'Taxes',
  },
  {
    term: 'LTV',
    definition: 'Loan-to-Value ratio — the maximum loan as a percentage of property value. For first property with no outstanding loans: Bank loan max 75% (≤30yr tenure, borrower ≤65); HDB loan max 80%. Lower LTV applies if loan tenure or borrower age exceeds limits.',
    category: 'Financing',
  },
  {
    term: 'MOP',
    definition: 'Minimum Occupation Period — mandatory period (typically 5 years) an HDB flat owner must live in before selling on the open market or renting out the entire unit. Clock starts from date of key collection.',
    category: 'HDB',
  },
  {
    term: 'MSR',
    definition: 'Mortgage Servicing Ratio — applies to HDB flats and ECs only. Caps monthly mortgage repayment at 30% of gross monthly income. More restrictive than TDSR and limits the loan quantum available for public housing.',
    category: 'Financing',
  },
  {
    term: 'OTP',
    definition: 'Option to Purchase — a legal document from the seller giving the buyer the right to purchase at an agreed price within a set period (14–21 days for HDB; 14 days for private property). Requires a 1% option fee. Exercising the OTP creates a binding contract.',
    category: 'Legal',
  },
  {
    term: 'S&P Agreement',
    definition: 'Sale & Purchase Agreement — the formal contract between buyer and seller following exercise of the OTP. For private property, a solicitor handles the conveyancing. For HDB, HDB oversees the process. Remaining down payment is due upon signing.',
    category: 'Legal',
  },
  {
    term: 'SORA',
    definition: 'Singapore Overnight Rate Average — the interest rate benchmark based on actual overnight transactions in Singapore\'s unsecured interbank market. Replaced SIBOR and SOR from 2024. Most floating-rate home loans are now pegged to 3-month compounded SORA.',
    category: 'Financing',
  },
  {
    term: 'Strata Title',
    definition: 'A form of property ownership for multi-unit developments (condos, apartments, shophouses). Each owner holds title to their unit plus a share value in the common property. The development is managed by a Management Corporation Strata Title (MCST).',
    category: 'Legal',
  },
  {
    term: 'TDSR',
    definition: 'Total Debt Servicing Ratio — all monthly debt obligations (mortgage, car loan, credit cards, personal loans) must not exceed 55% of gross monthly income. Applies to all property loans in Singapore.',
    category: 'Financing',
  },
  {
    term: 'URA',
    definition: 'Urban Redevelopment Authority — Singapore\'s land use planning and conservation authority. Maintains the Master Plan, regulates development, and publishes private residential transaction data (URA REALIS). Useful for checking transacted prices and planning controls.',
    category: 'General',
  },
  {
    term: 'Valuation',
    definition: 'A formal assessment of market value by a licensed valuer. Banks require a valuation report before approving a mortgage. CPF usage and LTV limits are based on the lower of purchase price or market valuation.',
    category: 'General',
  },
];

// ── Ecosystem Partners ───────────────────────────────────────────────────────

export const ecosystemPartners: EcosystemPartner[] = [
  { id: 'e1', name: 'PropertyGuru Finance', category: 'Loan', description: 'Mortgage broker comparing rates from 15+ banks. Free service with cash rebates up to S$1,200 on approved loans.', phone: '+65 6100 0000', website: 'propertyguru.com.sg/finance', rating: 4.7, reviews: 1240, isPremium: false },
  { id: 'e2', name: 'MoneySmart Mortgage', category: 'Loan', description: 'Independent rate comparison platform. Lowest-rate guarantee and dedicated broker support for first-time buyers.', phone: '+65 6100 1111', website: 'moneysmart.sg/home-loan', rating: 4.5, reviews: 980, isPremium: false },
  { id: 'e3', name: 'SG Mortgage Solutions', category: 'Loan', description: 'Boutique mortgage advisory offering in-person consultations. Specialists in complex structures, new launches, and refinancing.', phone: '+65 9901 2345', website: 'sgmortgage.com.sg', rating: 4.8, reviews: 432, isPremium: true },
  { id: 'e4', name: 'Rezt & Relax Interior', category: 'Renovation', description: 'Award-winning ID firm specialising in HDB and condo renovations. Fixed-price packages from S$28,000 with 3D rendering.', phone: '+65 9123 4567', website: 'reztnrelax.com', rating: 4.8, reviews: 2100, isPremium: true },
  { id: 'e5', name: 'Space Define Interior', category: 'Renovation', description: 'Modern Scandinavian and contemporary designs. Free 3D rendering. 3-year workmanship warranty included.', phone: '+65 9234 5678', website: 'spacedefine.com.sg', rating: 4.6, reviews: 876, isPremium: false },
  { id: 'e6', name: 'Yi Hai Interior Design', category: 'Renovation', description: 'Specialists in maximising small spaces. Smart storage solutions and multi-functional furniture for HDB flats.', phone: '+65 9345 6789', website: 'yihai.com.sg', rating: 4.4, reviews: 654, isPremium: false },
  { id: 'e7', name: 'Shalom Movers', category: 'Mover', description: 'ISO-certified moving company. Full packing & unpacking service. Free insurance coverage up to S$50,000.', phone: '+65 6456 7890', website: 'shalommovers.com.sg', rating: 4.9, reviews: 3200, isPremium: true },
  { id: 'e8', name: 'CheapMovers Singapore', category: 'Mover', description: 'Budget-friendly moving with transparent pricing and no hidden fees. Weekend and after-hours slots available.', phone: '+65 9567 8901', website: 'cheapmovers.sg', rating: 4.3, reviews: 1450, isPremium: false },
  { id: 'e9', name: 'MatchMover SG', category: 'Mover', description: 'On-demand moving marketplace. Get and compare quotes from 20+ vetted movers in real time.', phone: '+65 8012 3456', website: 'matchmover.sg', rating: 4.5, reviews: 2340, isPremium: false },
  { id: 'e10', name: 'Tan & Tan Solicitors', category: 'Legal', description: 'Specialist property law firm with 30+ years experience. All-inclusive conveyancing from S$2,200 for HDB.', phone: '+65 6678 9012', website: 'tantan-law.com.sg', rating: 4.7, reviews: 1890, isPremium: true },
  { id: 'e11', name: 'PKWA Law Practice', category: 'Legal', description: 'Comprehensive conveyancing and property legal services. HDB, EC, and private property specialists.', phone: '+65 6789 0123', website: 'pkwalaw.com', rating: 4.6, reviews: 1560, isPremium: false },
  { id: 'e12', name: 'Legal Hut Singapore', category: 'Legal', description: 'Affordable fixed-fee conveyancing. First-time buyer package includes all CPF and bank documentation.', phone: '+65 6890 1234', website: 'legalhut.com.sg', rating: 4.4, reviews: 780, isPremium: false },
];

// ── Agents ───────────────────────────────────────────────────────────────────

export const agents: Agent[] = [
  { id: 'a1', name: 'Sarah Tan Mei Ling', ceaNumber: 'R012345A', agency: 'ERA Realty Network', status: 'Active', registrationDate: '2018-03-15', expiryDate: '2027-03-14', phone: '+65 9100 0001' },
  { id: 'a2', name: 'David Lim Boon Keng', ceaNumber: 'R067890B', agency: 'PropNex Realty', status: 'Active', registrationDate: '2015-07-01', expiryDate: '2027-06-30', phone: '+65 9100 0002' },
  { id: 'a3', name: 'Michelle Wong Siu Lin', ceaNumber: 'R023456C', agency: 'OrangeTee & Tie', status: 'Active', registrationDate: '2020-01-20', expiryDate: '2027-01-19', phone: '+65 9100 0003' },
  { id: 'a4', name: 'Kevin Chng Wei Sheng', ceaNumber: 'R045678D', agency: 'Huttons Asia', status: 'Suspended', registrationDate: '2016-05-10', expiryDate: '2026-05-09', phone: '+65 9100 0004' },
  { id: 'a5', name: 'Linda Goh Bee Hwa', ceaNumber: 'R089012E', agency: 'Knight Frank Singapore', status: 'Active', registrationDate: '2012-11-30', expiryDate: '2027-11-29', phone: '+65 9100 0005' },
  { id: 'a6', name: 'Raymond Ho Teck Seng', ceaNumber: 'R034567F', agency: 'CBRE Singapore', status: 'Active', registrationDate: '2019-08-15', expiryDate: '2027-08-14', phone: '+65 9100 0006' },
  { id: 'a7', name: 'Janet Koh Shu Min', ceaNumber: 'R056789G', agency: 'ERA Realty Network', status: 'Expired', registrationDate: '2013-04-22', expiryDate: '2025-04-21', phone: '+65 9100 0007' },
  { id: 'a8', name: 'Marcus Ng Jun Hao', ceaNumber: 'R078901H', agency: 'PropNex Realty', status: 'Active', registrationDate: '2021-09-01', expiryDate: '2027-08-31', phone: '+65 9100 0008' },
];

// ── Finance Utilities ────────────────────────────────────────────────────────

/** Standard mortgage monthly payment (PMT formula) */
export function calcMonthlyPayment(principal: number, annualRate: number, tenureYears: number): number {
  const r = annualRate / 100 / 12;
  const n = tenureYears * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/** Buyer's Stamp Duty calculation */
export function calcBSD(price: number): number {
  let bsd = 0;
  const brackets = [
    { cap: 180000, rate: 0.01 },
    { cap: 180000, rate: 0.02 },
    { cap: 640000, rate: 0.03 },
    { cap: 500000, rate: 0.04 },
    { cap: 1000000, rate: 0.05 },
  ];
  let remaining = price;
  for (const b of brackets) {
    const taxable = Math.min(remaining, b.cap);
    bsd += taxable * b.rate;
    remaining -= taxable;
    if (remaining <= 0) break;
  }
  if (remaining > 0) bsd += remaining * 0.06;
  return Math.round(bsd);
}

/** ABSD for Singapore Citizens (first property = 0%) */
export function calcABSD(price: number, citizenship: string, propertyCount = 0): number {
  if (citizenship === 'SC' && propertyCount === 0) return 0;
  if (citizenship === 'SC' && propertyCount === 1) return Math.round(price * 0.20);
  if (citizenship === 'SPR' && propertyCount === 0) return Math.round(price * 0.05);
  if (citizenship === 'SPR' && propertyCount === 1) return Math.round(price * 0.30);
  return Math.round(price * 0.60); // Foreigner
}

/** Format SGD */
export function fmtSGD(amount: number): string {
  return 'S$' + Math.round(amount).toLocaleString('en-SG');
}

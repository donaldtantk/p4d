import Link from 'next/link';

const features = [
  { icon: '🏠', title: 'Personalised Property Match', desc: 'Enter your income, location preference, family size, and financial commitments. VIVE filters properties you can realistically afford.' },
  { icon: '💰', title: 'Cashflow & Loan Calculator', desc: 'Model monthly payments, stamp duty, CPF usage, and a 5-year cashflow projection for any property — before you speak to an agent.' },
  { icon: '🏦', title: 'Live Mortgage Rate Comparison', desc: 'Compare fixed, floating, and board rates from DBS, OCBC, UOB, and HDB Concessionary Loan in one place.' },
  { icon: '🔍', title: 'CEA Agent Verification', desc: "Check any agent's licence status, registration number, agency, and expiry date against the CEA Public Register instantly." },
  { icon: '📖', title: 'Plain-English Glossary', desc: 'TDSR, MSR, LTV, ABSD, BTO, HFE — every jargon term explained simply, categorised by Financing, HDB, Legal, and Taxes.' },
  { icon: '🤝', title: 'Vetted Ecosystem Partners', desc: 'Access trusted mortgage brokers, interior designers, movers, and property lawyers — all vetted and rated by the VIVE community.' },
];

const steps = [
  { step: '01', title: 'Check Your Eligibility', desc: "Answer 3 quick questions to confirm you meet Singapore's property purchase requirements." },
  { step: '02', title: 'Build Your Buyer Profile', desc: 'Enter your income, CPF balance, preferred locations, and existing commitments.' },
  { step: '03', title: 'Explore & Plan', desc: 'Browse matched properties, run loan calculations, verify agents, and connect with service partners — all from one dashboard.' },
];

const stats = [
  { value: '10+', label: 'Property Listings' },
  { value: '3', label: 'Partner Banks' },
  { value: '20+', label: 'Glossary Terms' },
  { value: '12', label: 'Ecosystem Partners' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-linear-to-br from-slate-900 via-slate-800 to-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-1.5 text-sm text-red-300 mb-6">
              <span className="w-2 h-2 bg-red-400 rounded-full" />
              Singapore First-Time Buyers
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Your independent guide to buying property in{' '}
              <span className="text-red-400">Singapore</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              VIVE consolidates property options, mortgage rates, agent verification, and legal guidelines so first-time buyers can plan confidently — without being overwhelmed.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/eligibility" className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold text-white transition-colors shadow-lg">
                Check My Eligibility →
              </Link>
              <Link href="/dashboard" className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg font-semibold text-white transition-colors">
                Browse Properties
              </Link>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <p className="text-xs text-slate-400 text-center">
              Data sourced from&nbsp;
              <span className="text-slate-300 font-medium">CEA</span>&nbsp;·&nbsp;
              <span className="text-slate-300 font-medium">DBS / OCBC / UOB</span>&nbsp;·&nbsp;
              <span className="text-slate-300 font-medium">HDB</span>&nbsp;·&nbsp;
              <span className="text-slate-300 font-medium">URA</span>&nbsp;·&nbsp;
              <span className="text-slate-300 font-medium">IRAS</span>&nbsp;·&nbsp;
              <span className="text-slate-300 font-medium">AGC / PKWA</span>
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-slate-900">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3">Everything a first-time buyer needs</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Stop bouncing between government portals, bank websites, and agent calls. VIVE brings it all together.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold mb-3">How VIVE works</h2>
            <p className="text-slate-400 max-w-lg mx-auto">Three steps from overwhelmed to ready to buy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((s) => (
              <div key={s.step}>
                <div className="text-6xl font-extrabold text-red-600/20 mb-3">{s.step}</div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/eligibility" className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-white transition-colors">
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Who is VIVE for */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Who is VIVE for?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
            {[
              '✅ Singapore Citizens or Permanent Residents',
              '✅ Aged 21 and above',
              '✅ Not an undischarged bankrupt',
              '✅ First-time property buyers',
              '✅ Buyers unfamiliar with HDB / loan options',
              '✅ Anyone wanting a second opinion before committing',
            ].map((item) => <div key={item}>{item}</div>)}
          </div>
          <div className="mt-6">
            <Link href="/eligibility" className="inline-block px-5 py-2.5 bg-slate-900 text-white rounded-lg font-semibold text-sm hover:bg-slate-700 transition-colors">
              Check if I qualify →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

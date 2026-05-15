'use client';

import { useState } from 'react';
import Link from 'next/link';
import { bankRates, calcMonthlyPayment, fmtSGD, type BankRate } from '@/lib/data';

const bankColors: Record<string, string> = {
  DBS: 'border-l-red-600',
  OCBC: 'border-l-amber-500',
  UOB: 'border-l-blue-600',
  HDB: 'border-l-teal-600',
};

const bankBadgeColors: Record<string, string> = {
  DBS: 'bg-red-600 text-white',
  OCBC: 'bg-amber-500 text-white',
  UOB: 'bg-blue-600 text-white',
  HDB: 'bg-teal-600 text-white',
};

function RateCard({ rate, loanAmount, tenure }: { rate: BankRate; loanAmount: number; tenure: number }) {
  const monthly = calcMonthlyPayment(loanAmount, rate.year1, tenure);
  return (
    <div className={`bg-white rounded-xl border border-gray-100 border-l-4 ${bankColors[rate.bank] || 'border-l-gray-300'} shadow-sm p-5`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${bankBadgeColors[rate.bank] || 'bg-gray-200 text-gray-700'}`}>
            {rate.bank}
          </span>
          <h3 className="font-bold text-slate-900 mt-2 text-sm">{rate.product}</h3>
        </div>
        <div className="text-right shrink-0">
          <p className="text-2xl font-extrabold text-slate-900">{rate.year1.toFixed(2)}%</p>
          <p className="text-xs text-gray-400">p.a. (Y1)</p>
        </div>
      </div>

      {/* Rate table */}
      <div className="grid grid-cols-4 gap-1 text-xs mb-4 bg-gray-50 rounded-lg p-3">
        <div className="text-center"><p className="text-gray-400 mb-1">Year 1</p><p className="font-bold text-slate-800">{rate.year1}%</p></div>
        <div className="text-center"><p className="text-gray-400 mb-1">Year 2</p><p className="font-bold text-slate-800">{rate.year2}%</p></div>
        <div className="text-center"><p className="text-gray-400 mb-1">Year 3</p><p className="font-bold text-slate-800">{rate.year3}%</p></div>
        <div className="text-center"><p className="text-gray-400 mb-1">After</p><p className="font-bold text-slate-800">{rate.afterLock}%</p></div>
      </div>

      <div className="flex justify-between items-center text-sm mb-3">
        <span className="text-gray-500">Est. monthly payment</span>
        <span className="font-extrabold text-red-700">{fmtSGD(Math.round(monthly))}</span>
      </div>

      <div className="space-y-1 text-xs text-gray-500 border-t border-gray-50 pt-3">
        <div className="flex justify-between"><span>Lock-in period</span><span className="font-medium text-slate-700">{rate.lockIn === 0 ? 'None' : `${rate.lockIn} years`}</span></div>
        <div className="flex justify-between"><span>Min. loan</span><span className="font-medium text-slate-700">{fmtSGD(rate.minLoan)}</span></div>
        <div className="flex justify-between"><span>Type</span><span className={`font-medium px-1.5 py-0.5 rounded text-xs ${rate.type === 'Fixed' ? 'bg-blue-50 text-blue-700' : rate.type === 'Floating' ? 'bg-amber-50 text-amber-700' : 'bg-teal-50 text-teal-700'}`}>{rate.type}</span></div>
      </div>

      <p className="text-xs text-gray-400 mt-3 leading-relaxed italic">{rate.notes}</p>
    </div>
  );
}

export default function RatesPage() {
  const [typeFilter, setTypeFilter] = useState<'All' | 'Fixed' | 'Floating' | 'Board'>('All');
  const [loanAmount, setLoanAmount] = useState(500000);
  const [tenure, setTenure] = useState(25);

  const filtered = typeFilter === 'All'
    ? bankRates
    : bankRates.filter((r) => r.type === typeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Mortgage Rates Comparison</h1>
        <p className="text-gray-500 max-w-2xl">
          Compare current indicative home loan rates from DBS, OCBC, UOB, and HDB Concessionary Loan. Use the calculator to estimate your monthly payment.
        </p>
      </div>

      {/* Calculator inputs */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
        <h2 className="font-bold text-slate-900 mb-5">Loan Calculator</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Loan Amount: <span className="font-bold">{fmtSGD(loanAmount)}</span>
            </label>
            <input
              type="range" min={100000} max={3000000} step={50000} value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-red-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>S$100k</span><span>S$3M</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Loan Tenure: <span className="font-bold">{tenure} years</span>
            </label>
            <input
              type="range" min={5} max={30} step={1} value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-red-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>5 years</span><span>30 years</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(['All', 'Fixed', 'Floating', 'Board'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              typeFilter === t
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
            }`}
          >
            {t}
            <span className="ml-1.5 text-xs opacity-60">
              ({t === 'All' ? bankRates.length : bankRates.filter((r) => r.type === t).length})
            </span>
          </button>
        ))}
      </div>

      {/* Rate cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {filtered.map((r) => (
          <RateCard key={r.product} rate={r} loanAmount={loanAmount} tenure={tenure} />
        ))}
      </div>

      {/* Key concepts */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
        <h2 className="font-bold text-slate-900 mb-4">Understanding Rate Types</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
          <div className="bg-white rounded-lg p-4 border border-blue-50">
            <p className="font-semibold text-blue-700 mb-1">Fixed Rate</p>
            <p className="text-gray-600">Interest rate is fixed for the lock-in period (usually 2–3 years). Provides certainty on monthly payments. Higher initial rate but immune to market fluctuations.</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-blue-50">
            <p className="font-semibold text-amber-700 mb-1">Floating (SORA)</p>
            <p className="text-gray-600">Pegged to 3-month compounded SORA + a spread. Rates move with market conditions — can go up or down. No lock-in means greater flexibility to refinance.</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-blue-50">
            <p className="font-semibold text-teal-700 mb-1">Board Rate (HDB)</p>
            <p className="text-gray-600">HDB concessionary rate = CPF OA rate + 0.1% (currently 2.6%). Only for eligible HDB buyers. LTV up to 80%. Most stable rate as CPF OA rate rarely changes.</p>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs text-gray-400 mb-4">
          Rates are indicative and subject to change. Always obtain an In-Principle Approval (IPA) directly from the bank before committing to a property.
        </p>
        <Link href="/ecosystem" className="inline-block px-5 py-2.5 bg-slate-900 hover:bg-slate-700 text-white rounded-lg text-sm font-semibold transition-colors">
          Find a Mortgage Broker →
        </Link>
      </div>
    </div>
  );
}

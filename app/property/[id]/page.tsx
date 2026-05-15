'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { properties, bankRates, calcMonthlyPayment, calcBSD, calcABSD, fmtSGD } from '@/lib/data';

export default function PropertyDetailPage() {
  const params = useParams();
  const property = properties.find((p) => p.id === params.id);

  const [downPct, setDownPct] = useState(25);
  const [tenure, setTenure] = useState(25);
  const [annualRate, setAnnualRate] = useState(2.75);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">🏚</p>
          <h1 className="text-xl font-bold text-slate-900 mb-2">Property not found</h1>
          <Link href="/dashboard" className="text-red-600 hover:underline text-sm">← Back to Search</Link>
        </div>
      </div>
    );
  }

  const purchasePrice = property.price;
  const downPayment = Math.round(purchasePrice * (downPct / 100));
  const loanAmount = purchasePrice - downPayment;
  const monthly = calcMonthlyPayment(loanAmount, annualRate, tenure);
  const totalRepayment = monthly * tenure * 12;
  const totalInterest = totalRepayment - loanAmount;
  const bsd = calcBSD(purchasePrice);
  const absd = calcABSD(purchasePrice, 'SC', 0);
  const conveyancing = 2800;
  const totalUpfront = downPayment + bsd + absd + conveyancing;

  // 5-year cashflow (simplified)
  const cashflowYears = [1, 2, 3, 4, 5].map((yr) => {
    const balance = loanAmount * Math.pow(1 + annualRate / 100 / 12, yr * 12)
      - monthly * (Math.pow(1 + annualRate / 100 / 12, yr * 12) - 1) / (annualRate / 100 / 12);
    const paid = monthly * yr * 12;
    const interest = paid - (loanAmount - Math.max(0, balance));
    return { yr, paid: Math.round(paid), interest: Math.round(interest), balance: Math.round(Math.max(0, balance)) };
  });

  const typeColors: Record<string, string> = {
    HDB: 'bg-blue-100 text-blue-700',
    EC: 'bg-purple-100 text-purple-700',
    Condo: 'bg-amber-100 text-amber-700',
    Landed: 'bg-green-100 text-green-700',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/dashboard" className="text-sm text-gray-400 hover:text-gray-600 mb-6 inline-block">← Back to Search</Link>

      {/* Hero */}
      <div className="bg-linear-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[property.type]} mb-3 inline-block`}>
              {property.type}
            </span>
            <h1 className="text-3xl font-extrabold mb-1">{property.name}</h1>
            <p className="text-slate-300 text-sm">📍 {property.location} &nbsp;·&nbsp; District {property.district}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-extrabold">{fmtSGD(property.price)}</p>
            <p className="text-slate-400 text-sm">{fmtSGD(Math.round(property.price / property.size))}/sqft</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Property Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-4">Property Details</h2>
            <dl className="space-y-3 text-sm">
              {[
                { label: 'Type', value: property.type },
                { label: 'Bedrooms', value: `${property.bedrooms} bed / ${property.bathrooms} bath` },
                { label: 'Floor Area', value: `${property.size.toLocaleString()} sqft` },
                { label: 'Tenure', value: property.tenure },
                ...(property.developer ? [{ label: 'Developer', value: property.developer }] : []),
                ...(property.topDate ? [{ label: 'TOP', value: property.topDate }] : []),
                { label: 'Last Transacted', value: fmtSGD(property.lastTransacted) },
                { label: 'Monthly Maintenance', value: `${fmtSGD(property.monthlyMaintenance)}/mo` },
                { label: 'Property Tax (est.)', value: `${fmtSGD(property.propertyTax)}/yr` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-2">
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="font-medium text-slate-800 text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Key Features */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-3">Key Features</h2>
            <ul className="space-y-2">
              {property.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-teal-500 mt-0.5">✓</span> {f}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">{property.description}</p>
        </div>

        {/* Right: Calculator */}
        <div className="lg:col-span-2 space-y-6">
          {/* Loan Calculator */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-5">Loan & Cashflow Calculator</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
              {/* Down payment */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Down Payment: <span className="text-slate-900 font-bold">{downPct}% ({fmtSGD(downPayment)})</span>
                </label>
                <input
                  type="range" min={5} max={50} value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5%</span><span>50%</span></div>
              </div>

              {/* Tenure */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Loan Tenure: <span className="text-slate-900 font-bold">{tenure} years</span>
                </label>
                <input
                  type="range" min={5} max={30} step={1} value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5yr</span><span>30yr</span></div>
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Interest Rate: <span className="text-slate-900 font-bold">{annualRate.toFixed(2)}% p.a.</span>
                </label>
                <input
                  type="range" min={1.5} max={5.0} step={0.05} value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1.5%</span><span>5%</span></div>
              </div>
            </div>

            {/* Key figures */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Monthly Payment', value: fmtSGD(Math.round(monthly)), highlight: true },
                { label: 'Loan Amount', value: fmtSGD(loanAmount) },
                { label: 'Total Repayment', value: fmtSGD(Math.round(totalRepayment)) },
                { label: 'Total Interest', value: fmtSGD(Math.round(totalInterest)) },
              ].map(({ label, value, highlight }) => (
                <div key={label} className={`rounded-lg p-3 text-center ${highlight ? 'bg-red-50 border border-red-100' : 'bg-gray-50'}`}>
                  <p className={`text-xs mb-1 ${highlight ? 'text-red-600' : 'text-gray-500'}`}>{label}</p>
                  <p className={`font-extrabold text-sm ${highlight ? 'text-red-700' : 'text-slate-900'}`}>{value}</p>
                </div>
              ))}
            </div>

            {/* 5-Year Cashflow Table */}
            <h3 className="font-semibold text-sm text-slate-700 mb-3">5-Year Cashflow Projection</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs text-gray-400 pb-2">Year</th>
                    <th className="text-right text-xs text-gray-400 pb-2">Cumulative Paid</th>
                    <th className="text-right text-xs text-gray-400 pb-2">Interest Paid</th>
                    <th className="text-right text-xs text-gray-400 pb-2">Outstanding Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {cashflowYears.map((row) => (
                    <tr key={row.yr} className="hover:bg-gray-50">
                      <td className="py-2 text-gray-600">Year {row.yr}</td>
                      <td className="py-2 text-right font-medium text-slate-800">{fmtSGD(row.paid)}</td>
                      <td className="py-2 text-right text-orange-600">{fmtSGD(row.interest)}</td>
                      <td className="py-2 text-right text-slate-600">{fmtSGD(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Upfront Costs */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-4">Upfront Costs Breakdown</h2>
            <div className="space-y-3 text-sm">
              {[
                { label: `Down Payment (${downPct}%)`, value: downPayment },
                { label: "Buyer's Stamp Duty (BSD)", value: bsd },
                { label: 'ABSD (SC, 1st property: 0%)', value: absd },
                { label: 'Legal / Conveyancing (est.)', value: conveyancing },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-gray-600">{label}</span>
                  <span className="font-semibold text-slate-800">{fmtSGD(value)}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-1">
                <span className="font-bold text-slate-900">Total Cash Required</span>
                <span className="font-extrabold text-red-700 text-base">{fmtSGD(totalUpfront)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">CPF OA funds can offset down payment and monthly installments where applicable. Indicative only.</p>
          </div>

          {/* Quick Rate Compare */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900">Quick Rate Comparison</h2>
              <Link href="/rates" className="text-xs text-red-600 hover:underline">View all rates →</Link>
            </div>
            <div className="space-y-2">
              {bankRates.slice(0, 4).map((r) => {
                const m = calcMonthlyPayment(loanAmount, r.year1, tenure);
                return (
                  <div key={r.product} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg text-sm">
                    <div>
                      <p className="font-medium text-slate-800">{r.bank}</p>
                      <p className="text-xs text-gray-500">{r.type} · {r.year1}% p.a.</p>
                    </div>
                    <p className="font-bold text-slate-900">{fmtSGD(Math.round(m))}/mo</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agent CTA */}
          <div className="bg-slate-900 text-white rounded-xl p-6">
            <h2 className="font-bold mb-2">Ready to take the next step?</h2>
            <p className="text-slate-400 text-sm mb-4">Always verify your agent&apos;s licence before signing anything.</p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/agents" className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold transition-colors">
                Verify Agent Licence
              </Link>
              <Link href="/ecosystem" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-colors">
                Find a Mortgage Broker
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

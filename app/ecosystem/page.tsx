'use client';

import { useState } from 'react';
import { ecosystemPartners, type EcosystemPartner } from '@/lib/data';

const categoryColors: Record<string, string> = {
  Loan: 'bg-blue-100 text-blue-700',
  Renovation: 'bg-amber-100 text-amber-700',
  Mover: 'bg-teal-100 text-teal-700',
  Legal: 'bg-purple-100 text-purple-700',
};

const categoryIcons: Record<string, string> = {
  Loan: '🏦',
  Renovation: '🛠',
  Mover: '🚛',
  Legal: '⚖️',
};

function PartnerCard({ partner, locked }: { partner: EcosystemPartner; locked: boolean }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-100 shadow-sm p-5 relative ${locked ? 'opacity-75' : ''}`}>
      {partner.isPremium && (
        <span className="absolute top-3 right-3 text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full border border-amber-200">
          ⭐ Featured
        </span>
      )}
      <div className="flex items-start gap-3 mb-3">
        <div className="text-2xl">{categoryIcons[partner.category]}</div>
        <div>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColors[partner.category]}`}>
            {partner.category}
          </span>
          <h3 className="font-bold text-slate-900 mt-1">{partner.name}</h3>
        </div>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed mb-4">{partner.description}</p>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className={`w-3.5 h-3.5 ${star <= Math.round(partner.rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="text-xs text-gray-500 ml-1">{partner.rating.toFixed(1)} · {partner.reviews.toLocaleString()} reviews</span>
      </div>

      {locked ? (
        <div className="mt-2 flex items-center gap-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-500">
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Contact details — <a href="/pricing" className="text-red-600 hover:underline font-medium">upgrade to Standard</a></span>
        </div>
      ) : (
        <div className="space-y-1 text-sm border-t border-gray-50 pt-3">
          <p className="text-gray-600">📞 {partner.phone}</p>
          <p className="text-gray-500 text-xs truncate">🌐 {partner.website}</p>
        </div>
      )}
    </div>
  );
}

export default function EcosystemPage() {
  const [category, setCategory] = useState<'All' | 'Loan' | 'Renovation' | 'Mover' | 'Legal'>('All');

  const filtered = category === 'All'
    ? ecosystemPartners
    : ecosystemPartners.filter((p) => p.category === category);

  const counts: Record<string, number> = {
    All: ecosystemPartners.length,
    Loan: ecosystemPartners.filter((p) => p.category === 'Loan').length,
    Renovation: ecosystemPartners.filter((p) => p.category === 'Renovation').length,
    Mover: ecosystemPartners.filter((p) => p.category === 'Mover').length,
    Legal: ecosystemPartners.filter((p) => p.category === 'Legal').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Ecosystem Partners</h1>
        <p className="text-gray-500 max-w-2xl">
          Vetted service providers across the full property purchase journey — mortgage brokers, interior designers, movers, and property lawyers.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {(['All', 'Loan', 'Renovation', 'Mover', 'Legal'] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              category === c
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
            }`}
          >
            {c !== 'All' && <span>{categoryIcons[c]}</span>}
            {c}
            <span className="opacity-60 text-xs">({counts[c]})</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {filtered.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} locked={false} />
        ))}
      </div>

      {/* Upgrade CTA */}
      <div className="bg-linear-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Want priority access to featured partners?</h2>
          <p className="text-slate-400 text-sm">Upgrade to Standard or Premium to unlock direct contact details and exclusive deals.</p>
        </div>
        <a
          href="/pricing"
          className="shrink-0 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors whitespace-nowrap"
        >
          View Pricing Plans
        </a>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { properties, calcMonthlyPayment, fmtSGD, type Property, type BuyerProfile } from '@/lib/data';

const typeColors: Record<string, string> = {
  HDB: 'bg-blue-100 text-blue-700',
  EC: 'bg-purple-100 text-purple-700',
  Condo: 'bg-amber-100 text-amber-700',
  Landed: 'bg-green-100 text-green-700',
};

function AffordabilityBadge({ affordable }: { affordable: boolean }) {
  return affordable ? (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
      <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" /> Within budget
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">
      <span className="w-1.5 h-1.5 bg-orange-400 rounded-full" /> May stretch budget
    </span>
  );
}

function PropertyCard({ property, maxPrice }: { property: Property; maxPrice: number }) {
  const monthly = calcMonthlyPayment(property.price * 0.75, 2.75, 25);
  const affordable = property.price <= maxPrice;

  return (
    <Link href={`/property/${property.id}`} className="block bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
      {/* Colour strip */}
      <div className={`h-2 ${affordable ? 'bg-teal-500' : 'bg-orange-400'}`} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColors[property.type]}`}>
            {property.type}
          </span>
          <AffordabilityBadge affordable={affordable} />
        </div>

        <h3 className="font-bold text-slate-900 mb-1 group-hover:text-red-600 transition-colors">{property.name}</h3>
        <p className="text-sm text-gray-500 mb-4">📍 {property.location}</p>

        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-2xl font-extrabold text-slate-900">{fmtSGD(property.price)}</p>
            <p className="text-xs text-gray-400">{fmtSGD(Math.round(property.price / property.size))}/sqft</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-700">~{fmtSGD(Math.round(monthly))}/mo</p>
            <p className="text-xs text-gray-400">est. mortgage</p>
          </div>
        </div>

        <div className="flex gap-4 text-sm text-gray-600 border-t border-gray-50 pt-3">
          <span>🛏 {property.bedrooms} bed</span>
          <span>📐 {property.size.toLocaleString()} sqft</span>
          <span>📅 {property.tenure === 'Freehold' ? 'FH' : '99yr'}</span>
        </div>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<BuyerProfile | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'size_desc'>('price_asc');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('vive_profile');
    if (stored) {
      try { setProfile(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, []);

  if (!mounted) return null;

  // Affordability calculation
  const maxMonthlyMortgage = profile
    ? Math.min(profile.income * 0.55 - profile.monthlyDebts, profile.income * 0.30)
    : Infinity;
  const estimatedMaxLoan = maxMonthlyMortgage < Infinity && maxMonthlyMortgage > 0
    ? (maxMonthlyMortgage * (Math.pow(1.00229, 300) - 1)) / (0.00229 * Math.pow(1.00229, 300))
    : Infinity;
  const maxPrice = estimatedMaxLoan < Infinity ? estimatedMaxLoan / 0.75 : Infinity;

  // Filter
  let filtered = [...properties];
  if (typeFilter !== 'All') filtered = filtered.filter((p) => p.type === typeFilter);
  if (profile?.propertyTypes?.length) {
    filtered = filtered.filter((p) => profile.propertyTypes.includes(p.type));
  }

  // Sort
  if (sortBy === 'price_asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price_desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'size_desc') filtered.sort((a, b) => b.size - a.size);

  const affordable = filtered.filter((p) => p.price <= maxPrice);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Property Search</h1>
          {profile ? (
            <p className="text-gray-500 text-sm mt-1">
              Showing results based on your profile &nbsp;·&nbsp;
              <Link href="/profile" className="text-red-600 hover:underline">Edit profile</Link>
            </p>
          ) : (
            <p className="text-gray-500 text-sm mt-1">
              <Link href="/profile" className="text-red-600 hover:underline">Build your buyer profile</Link> for personalised results
            </p>
          )}
        </div>
        {profile && maxPrice < Infinity && (
          <div className="bg-teal-50 border border-teal-100 rounded-xl px-5 py-3 text-sm">
            <p className="text-teal-600 text-xs">Your indicative budget</p>
            <p className="font-extrabold text-teal-800 text-xl">{fmtSGD(Math.round(maxPrice))}</p>
            <p className="text-teal-500 text-xs">{affordable.length} properties within range</p>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex gap-2 flex-wrap">
          {['All', 'HDB', 'EC', 'Condo', 'Landed'].map((t) => (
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
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="size_desc">Largest First</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-6">{filtered.length} propert{filtered.length === 1 ? 'y' : 'ies'} found</p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-4">🏚</p>
          <p className="text-lg font-medium">No properties match your filters</p>
          <button onClick={() => setTypeFilter('All')} className="mt-4 text-red-600 hover:underline text-sm">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} maxPrice={maxPrice} />
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="mt-12 bg-slate-900 text-white rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold mb-2">Not sure which type is right for you?</h2>
        <p className="text-slate-400 text-sm mb-5">Compare mortgage rates across DBS, OCBC, and UOB to understand your financing options first.</p>
        <Link href="/rates" className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors">
          Compare Mortgage Rates
        </Link>
      </div>
    </div>
  );
}

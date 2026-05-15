'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { BuyerProfile } from '@/lib/data';

const locations = [
  'Central', 'East', 'West', 'North', 'North-East',
  'Tampines', 'Jurong', 'Woodlands', 'Punggol', 'Sengkang',
  'Queenstown', 'Bishan', 'Ang Mo Kio', 'Clementi', 'Bedok',
];

const propertyTypeOptions = ['HDB', 'EC', 'Condo', 'Landed'];

export default function ProfilePage() {
  const router = useRouter();
  const [form, setForm] = useState<BuyerProfile>({
    income: 0,
    cpfOA: 0,
    locationPrefs: [],
    familySize: 2,
    monthlyDebts: 0,
    propertyTypes: ['HDB', 'EC'],
    citizenship: 'SC',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function toggleLocation(loc: string) {
    setForm((f) => ({
      ...f,
      locationPrefs: f.locationPrefs.includes(loc)
        ? f.locationPrefs.filter((l) => l !== loc)
        : [...f.locationPrefs, loc],
    }));
  }

  function toggleType(t: string) {
    setForm((f) => ({
      ...f,
      propertyTypes: f.propertyTypes.includes(t)
        ? f.propertyTypes.filter((x) => x !== t)
        : [...f.propertyTypes, t],
    }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.income || form.income < 1000) e.income = 'Please enter a valid monthly income (min S$1,000)';
    if (form.locationPrefs.length === 0) e.locationPrefs = 'Please select at least one preferred location';
    if (form.propertyTypes.length === 0) e.propertyTypes = 'Please select at least one property type';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    localStorage.setItem('vive_profile', JSON.stringify(form));
    router.push('/dashboard');
  }

  // Live affordability preview
  const maxMonthlyMortgage = Math.min(
    form.income * 0.55 - form.monthlyDebts,
    form.income * 0.30, // MSR approximation
  );
  const estimatedMaxLoan = maxMonthlyMortgage > 0
    ? Math.round((maxMonthlyMortgage * (Math.pow(1.00217, 300) - 1)) / (0.00217 * Math.pow(1.00217, 300)))
    : 0;
  const estimatedMaxPrice = Math.round(estimatedMaxLoan / 0.75);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link href="/eligibility" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-block">← Back to Eligibility</Link>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Build Your Buyer Profile</h1>
          <p className="text-gray-500">Tell us about yourself so we can match you to the right properties.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Citizenship */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-4">Citizenship Status</h2>
            <div className="flex gap-3 flex-wrap">
              {(['SC', 'SPR', 'Foreigner'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, citizenship: c }))}
                  className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-colors ${
                    form.citizenship === c
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {c === 'SC' ? 'Singapore Citizen' : c === 'SPR' ? 'Permanent Resident' : 'Foreigner'}
                </button>
              ))}
            </div>
          </div>

          {/* Financial Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-4">Financial Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Gross Monthly Income (S$)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 5000"
                  value={form.income || ''}
                  onChange={(e) => setForm((f) => ({ ...f, income: Number(e.target.value) }))}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
                {errors.income && <p className="text-red-500 text-xs mt-1">{errors.income}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  CPF Ordinary Account Balance (S$)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 50000"
                  value={form.cpfOA || ''}
                  onChange={(e) => setForm((f) => ({ ...f, cpfOA: Number(e.target.value) }))}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Monthly Debt Obligations (S$)
                  <span className="text-gray-400 font-normal text-xs ml-1">(car loan, credit cards, etc.)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 500"
                  value={form.monthlyDebts || ''}
                  onChange={(e) => setForm((f) => ({ ...f, monthlyDebts: Number(e.target.value) }))}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Family / Household Size
                </label>
                <select
                  value={form.familySize}
                  onChange={(e) => setForm((f) => ({ ...f, familySize: Number(e.target.value) }))}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live affordability preview */}
            {form.income > 0 && (
              <div className="mt-5 bg-teal-50 border border-teal-100 rounded-lg p-4 text-sm">
                <p className="font-semibold text-teal-800 mb-2">💡 Indicative Affordability</p>
                <div className="grid grid-cols-2 gap-3 text-teal-700">
                  <div>
                    <p className="text-xs text-teal-600">Max Monthly Mortgage</p>
                    <p className="font-bold">S${Math.max(0, Math.round(maxMonthlyMortgage)).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-teal-600">Indicative Max Property Price</p>
                    <p className="font-bold">S${Math.max(0, estimatedMaxPrice).toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-xs text-teal-500 mt-2">Based on 30% MSR, 25-year tenure, 2.75% rate. Indicative only.</p>
              </div>
            )}
          </div>

          {/* Location Preferences */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-1">Preferred Locations</h2>
            <p className="text-sm text-gray-500 mb-4">Select all areas you would consider living in.</p>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => toggleLocation(loc)}
                  className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                    form.locationPrefs.includes(loc)
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
            {errors.locationPrefs && <p className="text-red-500 text-xs mt-2">{errors.locationPrefs}</p>}
          </div>

          {/* Property Types */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-1">Property Types</h2>
            <p className="text-sm text-gray-500 mb-4">Select the types of property you are open to.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {propertyTypeOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleType(t)}
                  className={`py-3 rounded-lg border-2 text-sm font-semibold transition-colors ${
                    form.propertyTypes.includes(t)
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {errors.propertyTypes && <p className="text-red-500 text-xs mt-2">{errors.propertyTypes}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-base transition-colors shadow-sm"
          >
            Find My Properties →
          </button>
        </form>
      </div>
    </div>
  );
}

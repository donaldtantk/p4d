'use client';

import { useState, useMemo } from 'react';
import { glossaryTerms, type GlossaryTerm } from '@/lib/data';

const categoryColors: Record<string, string> = {
  Financing: 'bg-blue-100 text-blue-700',
  HDB: 'bg-teal-100 text-teal-700',
  Legal: 'bg-purple-100 text-purple-700',
  Taxes: 'bg-red-100 text-red-700',
  General: 'bg-gray-100 text-gray-700',
};

const categories = ['All', 'Financing', 'HDB', 'Legal', 'Taxes', 'General'] as const;

function TermCard({ term }: { term: GlossaryTerm }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${categoryColors[term.category]}`}>
            {term.category}
          </span>
          <span className="font-bold text-slate-900">{term.term}</span>
        </div>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {open && (
        <div className="px-4 pb-4 border-t border-gray-50">
          <p className="text-sm text-slate-600 leading-relaxed pt-3">{term.definition}</p>
        </div>
      )}
    </div>
  );
}

export default function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<typeof categories[number]>('All');

  const filtered = useMemo(() => {
    let result = [...glossaryTerms];
    if (category !== 'All') result = result.filter((t) => t.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q),
      );
    }
    return result.sort((a, b) => a.term.localeCompare(b.term));
  }, [query, category]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Property Glossary</h1>
        <p className="text-gray-500">
          Plain-English explanations of every property, financing, and legal term you&apos;ll encounter as a first-time buyer in Singapore.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-6 space-y-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms (e.g. TDSR, stamp duty, BTO…)"
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-400"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                category === c
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              {c}
              {c !== 'All' && (
                <span className="ml-1 opacity-60">
                  ({glossaryTerms.filter((t) => t.category === c).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-gray-500 mb-4">
        {filtered.length} term{filtered.length !== 1 ? 's' : ''} found
      </p>

      {/* Terms */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-3xl mb-3">📖</p>
          <p>No terms match your search. Try a different keyword.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => (
            <TermCard key={t.term} term={t} />
          ))}
        </div>
      )}
    </div>
  );
}

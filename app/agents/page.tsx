'use client';

import { useState } from 'react';
import { agents, type Agent, type AgentStatus } from '@/lib/data';

function StatusBadge({ status }: { status: AgentStatus }) {
  const styles: Record<AgentStatus, string> = {
    Active: 'bg-teal-100 text-teal-700 border-teal-200',
    Suspended: 'bg-red-100 text-red-700 border-red-200',
    Expired: 'bg-gray-100 text-gray-600 border-gray-200',
  };
  const icons: Record<AgentStatus, string> = { Active: '✓', Suspended: '⚠', Expired: '✕' };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {icons[status]} {status}
    </span>
  );
}

function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-base">{agent.name}</h3>
          <p className="text-sm text-gray-500">{agent.agency}</p>
        </div>
        <StatusBadge status={agent.status} />
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <div>
          <dt className="text-xs text-gray-400">CEA Reg. No.</dt>
          <dd className="font-mono font-medium text-slate-800">{agent.ceaNumber}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-400">Phone</dt>
          <dd className="text-slate-700">{agent.phone}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-400">Registration Date</dt>
          <dd className="text-slate-700">{agent.registrationDate}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-400">Expiry Date</dt>
          <dd className="text-slate-700">{agent.expiryDate}</dd>
        </div>
      </dl>
      {agent.status !== 'Active' && (
        <div className="mt-3 p-2 bg-amber-50 border border-amber-100 rounded-lg text-xs text-amber-700">
          ⚠ This agent&apos;s registration is {agent.status.toLowerCase()}. Do not engage until status is verified directly with CEA.
        </div>
      )}
    </div>
  );
}

export default function AgentsPage() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState<Agent[]>([]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const found = agents.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.ceaNumber.toLowerCase().includes(q) ||
        a.agency.toLowerCase().includes(q),
    );
    setResults(found);
    setSearched(true);
  }

  function handleClear() {
    setQuery('');
    setSearched(false);
    setResults([]);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Verify an Agent&apos;s Licence</h1>
        <p className="text-gray-500 leading-relaxed">
          All property agents in Singapore must be registered with the{' '}
          <strong>Council for Estate Agencies (CEA)</strong>. Always verify before signing any document or paying a deposit.
        </p>
      </div>

      {/* Search Box */}
      <form onSubmit={handleSearch} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Search by agent name, CEA registration number, or agency
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Sarah Tan, R012345A, PropNex"
            className="flex-1 border border-gray-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-400 text-sm"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-sm transition-colors whitespace-nowrap"
          >
            Search
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">Try: &ldquo;Sarah&rdquo;, &ldquo;PropNex&rdquo;, or &ldquo;R012345A&rdquo;</p>
      </form>

      {/* Results */}
      {searched && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">
              {results.length === 0
                ? 'No agents found matching your search'
                : `${results.length} agent${results.length !== 1 ? 's' : ''} found`}
            </p>
            <button onClick={handleClear} className="text-xs text-red-600 hover:underline">Clear search</button>
          </div>

          {results.length === 0 ? (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 text-sm text-amber-800">
              <p className="font-semibold mb-2">Agent not found in demo database</p>
              <p className="text-amber-700 leading-relaxed">
                In production, VIVE queries the live CEA Public Register. If an agent cannot be verified,{' '}
                <strong>do not proceed</strong> with the transaction. Visit{' '}
                <a
                  href="https://www.cea.gov.sg/aceas/public-register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  cea.gov.sg
                </a>{' '}
                to check directly.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Info box */}
      {!searched && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm text-slate-700">
          <h2 className="font-bold mb-3">Why verify your agent?</h2>
          <ul className="space-y-2 text-slate-600">
            {[
              'Only CEA-registered agents are legally allowed to facilitate property transactions in Singapore.',
              'Suspended or expired agents cannot represent buyers or sellers.',
              'If an agent is not listed in the CEA register, any transaction facilitated may be invalid.',
              "VIVE's demo database contains sample agents — including one Suspended and one Expired as examples.",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-blue-400 shrink-0 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

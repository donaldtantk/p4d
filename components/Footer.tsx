import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-red-600 rounded-lg w-7 h-7 flex items-center justify-center">
                <span className="text-white font-black text-xs">V</span>
              </div>
              <span className="text-white font-bold text-lg">VIVE</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Singapore&apos;s independent property advisory platform for first-time buyers.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Tools</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/eligibility', label: 'Eligibility Checker' },
                { href: '/profile', label: 'Buyer Profile' },
                { href: '/dashboard', label: 'Property Search' },
                { href: '/rates', label: 'Mortgage Rates' },
                { href: '/agents', label: 'Verify Agent' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/glossary', label: 'Property Glossary' },
                { href: '/ecosystem', label: 'Ecosystem Partners' },
                { href: '/pricing', label: 'Pricing Plans' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Data Sources</h3>
            <ul className="space-y-1 text-xs text-slate-400">
              <li>CEA — Agent licence verification</li>
              <li>DBS / OCBC / UOB — Mortgage rates</li>
              <li>HDB — Housing guidelines</li>
              <li>URA — Private market data</li>
              <li>IRAS — Stamp duty & taxes</li>
              <li>AGC / PKWA — Legal guidelines</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-700">
          <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
            <strong className="text-slate-400">Disclaimer:</strong> VIVE is an independent information platform and does not constitute financial, legal, or investment advice. All property data, rates, and calculations are indicative only. Users must conduct their own due diligence and consult licensed professionals before making any property purchase decision. VIVE is not affiliated with HDB, CEA, URA, IRAS, or any financial institution.
          </p>
          <p className="text-xs text-slate-600 mt-4">
            © {new Date().getFullYear()} VIVE Singapore. Singapore only. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

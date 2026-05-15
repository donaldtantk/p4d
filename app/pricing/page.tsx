import Link from 'next/link';

const tiers = [
  {
    name: 'Free',
    price: 'S$0',
    period: 'forever',
    description: 'Get started and explore the basics.',
    cta: 'Get Started',
    ctaHref: '/eligibility',
    highlight: false,
    features: [
      { label: 'Eligibility checker', included: true },
      { label: 'Buyer profile setup', included: true },
      { label: 'Property search (10 listings)', included: true },
      { label: 'Basic loan calculator', included: true },
      { label: 'Property glossary (all terms)', included: true },
      { label: 'CEA agent verification', included: true },
      { label: 'Mortgage rate comparison', included: true },
      { label: 'Transacted price history', included: false },
      { label: 'Ecosystem partner contacts', included: false },
      { label: 'Detailed cashflow projection', included: false },
      { label: 'Stamp duty calculator', included: false },
      { label: 'Curated partner deals', included: false },
    ],
  },
  {
    name: 'Standard',
    price: 'S$9.90',
    period: '/month',
    description: 'Everything you need to make an informed decision.',
    cta: 'Start Standard',
    ctaHref: '#',
    highlight: true,
    badge: 'Most Popular',
    features: [
      { label: 'Everything in Free', included: true },
      { label: 'Transacted price history (5 yrs)', included: true },
      { label: 'Ecosystem partner contacts', included: true },
      { label: 'Detailed cashflow projection', included: true },
      { label: 'Stamp duty calculator', included: true },
      { label: 'CPF OA impact modelling', included: true },
      { label: 'Unlimited property saves', included: true },
      { label: 'Email alerts on new listings', included: true },
      { label: 'Curated partner deals', included: false },
      { label: 'Priority support', included: false },
      { label: 'Renovation cost estimator', included: false },
      { label: 'White-glove onboarding', included: false },
    ],
  },
  {
    name: 'Premium',
    price: 'S$29.90',
    period: '/month',
    description: 'Full advisory suite for serious buyers.',
    cta: 'Go Premium',
    ctaHref: '#',
    highlight: false,
    features: [
      { label: 'Everything in Standard', included: true },
      { label: 'Curated partner deals', included: true },
      { label: 'Priority support (24hr response)', included: true },
      { label: 'Renovation cost estimator', included: true },
      { label: 'White-glove onboarding call', included: true },
      { label: 'Full transacted price history', included: true },
      { label: 'Neighbourhood demand analytics', included: true },
      { label: 'Mortgage broker matching', included: true },
      { label: 'Legal checklist & templates', included: true },
      { label: 'CPF withdrawal planner', included: true },
      { label: 'Portfolio tracking (post-purchase)', included: true },
      { label: 'Early access to new features', included: true },
    ],
  },
];

const faqs = [
  {
    q: 'Can I upgrade or downgrade my plan?',
    a: 'Yes. You can upgrade at any time and the pro-rated amount will be applied immediately. Downgrades take effect at the next billing cycle.',
  },
  {
    q: 'Is payment information secure?',
    a: 'VIVE uses Stripe for payment processing. We never store your card details on our servers. All transactions are encrypted.',
  },
  {
    q: 'What counts as "transacted price history"?',
    a: 'Access to URA REALIS and HDB resale transaction data for the past 5 years (Standard) or full available history (Premium), searchable by street, project, and unit type.',
  },
  {
    q: 'Do I need a subscription to verify an agent?',
    a: 'No. CEA agent verification, the property glossary, mortgage rate comparison, and the basic eligibility checker are all available on the Free tier.',
  },
  {
    q: 'Is VIVE a licensed financial adviser?',
    a: 'No. VIVE is an information and planning platform. All calculations and data are indicative. You should consult a licensed mortgage broker or financial adviser before committing to a loan.',
  },
];

function CheckIcon({ included }: { included: boolean }) {
  if (included) {
    return (
      <svg className="w-4 h-4 text-teal-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-gray-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Start for free. Upgrade when you need deeper insights. Cancel anytime — no contracts, no commitment.
        </p>
      </div>

      {/* Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative rounded-2xl border-2 p-7 flex flex-col ${
              tier.highlight
                ? 'border-red-500 bg-white shadow-xl'
                : 'border-gray-100 bg-white shadow-sm'
            }`}
          >
            {tier.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {tier.badge}
                </span>
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-xl font-extrabold text-slate-900 mb-1">{tier.name}</h2>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-3xl font-extrabold text-slate-900">{tier.price}</span>
                {tier.period && <span className="text-gray-400 text-sm">{tier.period}</span>}
              </div>
              <p className="text-sm text-gray-500">{tier.description}</p>
            </div>

            <ul className="space-y-2.5 flex-1 mb-7">
              {tier.features.map((f) => (
                <li key={f.label} className={`flex items-center gap-2.5 text-sm ${f.included ? 'text-slate-700' : 'text-gray-400'}`}>
                  <CheckIcon included={f.included} />
                  {f.label}
                </li>
              ))}
            </ul>

            <Link
              href={tier.ctaHref}
              className={`block w-full py-3 rounded-xl font-bold text-sm text-center transition-colors ${
                tier.highlight
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              {tier.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* Monetisation note */}
      <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 mb-12 text-sm text-gray-600">
        <h2 className="font-bold text-slate-900 mb-2">How VIVE stays independent</h2>
        <p className="leading-relaxed">
          VIVE earns revenue through <strong>tiered user subscriptions</strong> and{' '}
          <strong>Featured Partner listings</strong> from ecosystem advertisers (mortgage brokers, renovators, movers, and legal firms). Featured partners are clearly labelled.
          VIVE <em>never</em> receives commissions from property developers, agents, or banks for recommending specific products or projects.
        </p>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="font-semibold text-slate-900 mb-2">{faq.q}</p>
              <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="mt-14 text-center">
        <p className="text-gray-500 text-sm mb-4">Not ready to subscribe? Start with the free tools.</p>
        <Link
          href="/eligibility"
          className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-colors"
        >
          Check My Eligibility — Free
        </Link>
      </div>
    </div>
  );
}

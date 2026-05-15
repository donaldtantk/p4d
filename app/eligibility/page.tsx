'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Step = 1 | 2 | 3 | 'pass' | 'fail';

interface Answers {
  isSingaporean: boolean | null;
  isAdult: boolean | null;
  isBankrupt: boolean | null;
}

export default function EligibilityPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [answers, setAnswers] = useState<Answers>({
    isSingaporean: null,
    isAdult: null,
    isBankrupt: null,
  });

  function handleAnswer(key: keyof Answers, value: boolean) {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);

    // Immediate fail conditions
    if (key === 'isSingaporean' && !value) { setStep('fail'); return; }
    if (key === 'isAdult' && !value) { setStep('fail'); return; }
    if (key === 'isBankrupt' && value) { setStep('fail'); return; }

    // Advance
    if (key === 'isSingaporean') setStep(2);
    else if (key === 'isAdult') setStep(3);
    else if (key === 'isBankrupt') setStep('pass');
  }

  const totalSteps = 3;

  if (step === 'pass') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">You&apos;re eligible!</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Great news — you meet the basic eligibility requirements to purchase property in Singapore. Let&apos;s build your buyer profile to find the right options for you.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => router.push('/profile')}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
            >
              Build My Buyer Profile →
            </button>
            <Link href="/dashboard" className="block w-full py-3 border border-gray-200 text-slate-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors">
              Skip to Property Search
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'fail') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Not eligible at this time</h1>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Based on your answers, you may not currently meet the requirements to purchase residential property in Singapore.
          </p>
          <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 text-sm text-amber-800 text-left mb-8 space-y-2">
            <p className="font-semibold">Why eligibility matters:</p>
            <ul className="list-disc list-inside space-y-1 text-amber-700">
              <li>Must be Singapore Citizen or Permanent Resident (for HDB)</li>
              <li>Must be at least 21 years old</li>
              <li>Undischarged bankrupts cannot take a mortgage loan</li>
            </ul>
            <p className="text-xs text-amber-600 mt-2">
              Foreigners may purchase certain private property with ABSD of 60%.
            </p>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => { setStep(1); setAnswers({ isSingaporean: null, isAdult: null, isBankrupt: null }); }}
              className="w-full py-3 bg-slate-900 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
            >
              Start Over
            </button>
            <Link href="/glossary" className="block w-full py-3 border border-gray-200 text-slate-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors">
              Learn about Eligibility Rules
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const questions: Record<number, { question: string; sub: string; yesLabel: string; noLabel: string; key: keyof Answers }> = {
    1: {
      question: 'Are you a Singapore Citizen or Permanent Resident?',
      sub: 'HDB flats and ECs are only available to SC/SPR. Foreigners may purchase certain private properties.',
      yesLabel: 'Yes, I am SC or SPR',
      noLabel: 'No, I am a foreigner',
      key: 'isSingaporean',
    },
    2: {
      question: 'Are you 21 years old or above?',
      sub: 'Singapore law requires property buyers to be at least 21 years of age.',
      yesLabel: 'Yes, I am 21 or older',
      noLabel: 'No, I am under 21',
      key: 'isAdult',
    },
    3: {
      question: 'Are you currently an undischarged bankrupt?',
      sub: 'Undischarged bankrupts are unable to obtain a mortgage loan in Singapore.',
      yesLabel: 'Yes, I am bankrupt',
      noLabel: 'No, I am not bankrupt',
      key: 'isBankrupt',
    },
  };

  const q = questions[step as number];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-md w-full">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-block">← Back to Home</Link>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Eligibility Check</h1>
          <p className="text-sm text-gray-500">Step {step as number} of {totalSteps}</p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-100 rounded-full h-1.5 mb-8">
          <div
            className="bg-red-600 h-1.5 rounded-full transition-all"
            style={{ width: `${((step as number) / totalSteps) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-2">{q.question}</h2>
          <p className="text-sm text-gray-500 leading-relaxed">{q.sub}</p>
        </div>

        {/* Answer buttons */}
        <div className="space-y-3">
          <button
            onClick={() => handleAnswer(q.key, true)}
            className="w-full py-3.5 px-5 bg-white border-2 border-gray-200 hover:border-red-400 hover:bg-red-50 text-slate-700 font-medium rounded-xl transition-all text-left"
          >
            {q.yesLabel}
          </button>
          <button
            onClick={() => handleAnswer(q.key, false)}
            className="w-full py-3.5 px-5 bg-white border-2 border-gray-200 hover:border-red-400 hover:bg-red-50 text-slate-700 font-medium rounded-xl transition-all text-left"
          >
            {q.noLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

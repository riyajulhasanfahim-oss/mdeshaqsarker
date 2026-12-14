import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Language, OFFICIAL_LINKS, WARDS_LIST } from '../data/profileData';

interface ConnectSectionProps {
  lang: Language;
}

type FormMode = 'message' | 'volunteer';

interface SavedSubmission {
  refId: string;
  mode: FormMode;
  name: string;
  ward: string;
  timestamp: string;
}

export function ConnectSection({ lang }: ConnectSectionProps) {
  const [mode, setMode] = useState<FormMode>('message');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ward, setWard] = useState(WARDS_LIST[0].bn);
  const [topic, setTopic] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SavedSubmission | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !details.trim()) {
      setError(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং বিস্তারিত তথ্য পূরণ করুন।'
          : 'Please complete your name, phone number, and message details.'
      );
      return;
    }

    setError('');
    const refId = `DS-${String(Date.now()).slice(-6)}`;
    const submission: SavedSubmission = {
      refId,
      mode,
      name: name.trim(),
      ward,
      timestamp: new Date().toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('eshaq_sarker_submissions') || '[]');
      localStorage.setItem(
        'eshaq_sarker_submissions',
        JSON.stringify([submission, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage quota issues
    }

    setReceipt(submission);
    setName('');
    setPhone('');
    setTopic('');
    setDetails('');
  };

  return (
    <section id="connect" className="py-16 lg:py-24 bg-[#F9F7F3]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Outreach Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              {lang === 'bn' ? 'অধ্যায় ০৬ · নাগরিক সংযোগ ও মতামত' : 'Chapter 06 · Citizen Desk & Outreach'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B]">
              {lang === 'bn'
                ? 'আপনার এলাকার সমস্যা জানান অথবা স্বেচ্ছাসেবক হিসেবে যুক্ত হোন'
                : 'Share a Neighborhood Concern or Join as a Volunteer'}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.8] text-[#44403C]">
              {lang === 'bn'
                ? 'পুরান ঢাকা, ঢাকা-৭ এবং ঢাকা মহানগর দক্ষিণের প্রতিটি ওয়ার্ডের নাগরিক সমস্যা, উন্নয়ন প্রস্তাবনা এবং সাংগঠনিক কার্যক্রমে যুক্ত হতে সরাসরি বার্তা পাঠান।'
                : 'Whether reporting a ward infrastructure concern in Old Dhaka or joining Dhaka Metropolitan South grassroots organizing, your message reaches our civic desk directly.'}
            </p>

            <dl className="mt-8 divide-y divide-stone-200 border-t border-b border-stone-200">
              <div className="py-4">
                <dt className="text-xs font-medium text-[#57534E]">
                  {lang === 'bn' ? 'সাংগঠনিক অধিক্ষেত্র' : 'Organizational Jurisdiction'}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#18181B]">
                  {lang === 'bn'
                    ? 'ঢাকা মহানগর দক্ষিণ · বংশাল, লালবাগ, কামরাঙ্গীরচর, চকবাজার ও কোতোয়ালি'
                    : 'Dhaka Metropolitan South · Bangshal, Lalbagh, Kamrangirchar, Chawkbazar & Kotwali'}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#57534E]">
                  {lang === 'bn' ? 'অফিসিয়াল ফেসবুক পেজ' : 'Official Facebook Page'}
                </dt>
                <dd className="mt-1">
                  <a
                    href={OFFICIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline"
                  >
                    <span>facebook.com/mdeshaqsarker.fb</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#57534E]">
                  {lang === 'bn' ? 'ওয়েব পোর্টাল' : 'Web Portal'}
                </dt>
                <dd className="mt-1">
                  <a
                    href={OFFICIAL_LINKS.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] hover:text-[#14532D] transition-colors"
                  >
                    <span>ishaqsarker.com</span>
                    <ArrowUpRight className="w-4 h-4 text-[#57534E]" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Citizen Message / Volunteer Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-6 sm:p-10">
            {/* Segmented Mode Switch */}
            <div
              role="tablist"
              className="grid grid-cols-2 gap-1 p-1 bg-[#EFECE6] rounded-lg mb-8"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'message'}
                onClick={() => {
                  setMode('message');
                  setReceipt(null);
                  setError('');
                }}
                className={`py-2.5 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                  mode === 'message'
                    ? 'bg-white text-[#18181B] shadow-xs'
                    : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {lang === 'bn' ? 'নাগরিক সমস্যা ও মতামত' : 'Citizen Message'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'volunteer'}
                onClick={() => {
                  setMode('volunteer');
                  setReceipt(null);
                  setError('');
                }}
                className={`py-2.5 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                  mode === 'volunteer'
                    ? 'bg-white text-[#18181B] shadow-xs'
                    : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {lang === 'bn' ? 'স্বেচ্ছাসেবক হিসেবে যুক্ত হোন' : 'Join as Volunteer'}
              </button>
            </div>

            {receipt ? (
              <div className="py-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#14532D] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#18181B]">
                      {lang === 'bn'
                        ? 'আপনার বার্তা সফলভাবে নথিভুক্ত হয়েছে'
                        : 'Your Submission Has Been Recorded'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {lang === 'bn'
                        ? `ধন্যবাদ, ${receipt.name}। আপনার তথ্য আমাদের নাগরিক সমন্বয় ডেস্কে সংরক্ষিত হয়েছে। প্রয়োজনে সরাসরি ফেসবুক পেজের ইনবক্সেও যোগাযোগ করতে পারেন।`
                        : `Thank you, ${receipt.name}. Your inquiry has been logged for our ward outreach desk. You may also reach out directly via the official Facebook page.`}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 py-4 border-y border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <dt className="text-[#57534E]">
                      {lang === 'bn' ? 'রেফারেন্স নম্বর' : 'Reference ID'}
                    </dt>
                    <dd className="mt-1 font-semibold text-[#18181B] tabular-nums">
                      {receipt.refId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#57534E]">{lang === 'bn' ? 'ওয়ার্ড' : 'Ward'}</dt>
                    <dd className="mt-1 font-medium text-[#18181B]">{receipt.ward}</dd>
                  </div>
                  <div>
                    <dt className="text-[#57534E]">{lang === 'bn' ? 'তারিখ' : 'Date'}</dt>
                    <dd className="mt-1 font-medium text-[#18181B] tabular-nums">
                      {receipt.timestamp}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'নতুন বার্তা পাঠান' : 'Send Another Message'}
                  </button>
                  <a
                    href={OFFICIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#18181B] border border-stone-300 hover:border-[#18181B] rounded-md transition-colors"
                  >
                    <span>{lang === 'bn' ? 'ফেসবুক পেজে যান' : 'Go to Facebook'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#14532D]" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="citizen-name"
                      className="block text-xs font-medium text-[#27272A] mb-1.5"
                    >
                      {lang === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                    </label>
                    <input
                      id="citizen-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'bn' ? 'যেমন: মো. রাশেদ হাসান' : 'e.g. Rashed Hasan'}
                      className="w-full px-3.5 py-2.5 text-sm text-[#18181B] bg-[#F9F7F3] border border-stone-300 rounded-md focus:bg-white focus:border-[#14532D] outline-none transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="citizen-phone"
                      className="block text-xs font-medium text-[#27272A] mb-1.5"
                    >
                      {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
                    </label>
                    <input
                      id="citizen-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={lang === 'bn' ? '০১XXXXXXXXX' : '01XXXXXXXXX'}
                      className="w-full px-3.5 py-2.5 text-sm text-[#18181B] bg-[#F9F7F3] border border-stone-300 rounded-md focus:bg-white focus:border-[#14532D] outline-none transition-colors tabular-nums"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="citizen-ward"
                      className="block text-xs font-medium text-[#27272A] mb-1.5"
                    >
                      {lang === 'bn' ? 'এলাকা / ওয়ার্ড নির্বাচন করুন' : 'Select Area / Ward'}
                    </label>
                    <select
                      id="citizen-ward"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#18181B] bg-[#F9F7F3] border border-stone-300 rounded-md focus:bg-white focus:border-[#14532D] outline-none transition-colors"
                    >
                      {WARDS_LIST.map((w, idx) => (
                        <option key={idx} value={w[lang]}>
                          {w[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="citizen-topic"
                      className="block text-xs font-medium text-[#27272A] mb-1.5"
                    >
                      {mode === 'message'
                        ? lang === 'bn'
                          ? 'বিষয় (ঐচ্ছিক)'
                          : 'Topic (Optional)'
                        : lang === 'bn'
                        ? 'আগ্রহের ক্ষেত্র (ঐচ্ছিক)'
                        : 'Area of Interest (Optional)'}
                    </label>
                    <input
                      id="citizen-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder={
                        mode === 'message'
                          ? lang === 'bn'
                            ? 'যেমন: জলাবদ্ধতা, সড়ক বা নাগরিক সেবা'
                            : 'e.g. Drainage, Streetlights, Safety'
                          : lang === 'bn'
                          ? 'যেমন: যুব সংগঠন, মিডিয়া, সমাজসেবা'
                          : 'e.g. Youth Outreach, Media, Relief'
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#18181B] bg-[#F9F7F3] border border-stone-300 rounded-md focus:bg-white focus:border-[#14532D] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="citizen-details"
                    className="block text-xs font-medium text-[#27272A] mb-1.5"
                  >
                    {mode === 'message'
                      ? lang === 'bn'
                        ? 'আপনার বার্তা বা এলাকার সমস্যার বিবরণ *'
                        : 'Your Message or Neighborhood Concern *'
                      : lang === 'bn'
                      ? 'আপনার সংক্ষিপ্ত পরিচয় ও যুক্ত হওয়ার আগ্রহ *'
                      : 'Brief Introduction & How You Would Like to Help *'}
                  </label>
                  <textarea
                    id="citizen-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      mode === 'message'
                        ? lang === 'bn'
                          ? 'বিস্তারিত লিখুন...'
                          : 'Write your message here...'
                        : lang === 'bn'
                        ? 'আপনার পেশা, এলাকা এবং স্বেচ্ছাসেবা সম্পর্কে লিখুন...'
                        : 'Share your neighborhood, background, and volunteer interest...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#18181B] bg-[#F9F7F3] border border-stone-300 rounded-md focus:bg-white focus:border-[#14532D] outline-none transition-colors resize-y"
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#57534E]">
                    {lang === 'bn'
                      ? 'আপনার ব্যক্তিগত তথ্য গোপনীয়তার সঙ্গে সংরক্ষিত থাকবে।'
                      : 'Your contact details are kept confidential for outreach coordination.'}
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {mode === 'message'
                      ? lang === 'bn'
                        ? 'বার্তা পাঠান'
                        : 'Submit Message'
                      : lang === 'bn'
                      ? 'স্বেচ্ছাসেবক আবেদন পাঠান'
                      : 'Register as Volunteer'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

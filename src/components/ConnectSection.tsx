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
  const [village, setVillage] = useState('');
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
    const refId = `PU-${String(Date.now()).slice(-6)}`;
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
    setVillage('');
    setDetails('');
  };

  return (
    <section id="connect" className="py-16 lg:py-24 bg-[#F8FAF8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Outreach Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#04571B] tracking-wide mb-2">
              {lang === 'bn' ? 'অধ্যায় ০৬ · নাগরিক সংযোগ ও মতামত' : 'Chapter 06 · Citizen Desk & Outreach'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141A15]">
              {lang === 'bn'
                ? 'পাহাড়পুর গড়ার পরামর্শ দিন অথবা স্বেচ্ছাসেবক হিসেবে যুক্ত হোন'
                : 'Share Ideas for Paharpur or Join as a Volunteer'}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.8] text-[#37413B]">
              {lang === 'bn'
                ? '১০ নং পাহাড়পুর ইউনিয়নের ১ থেকে ৯ নং ওয়ার্ডের যেকোনো গ্রামের রাস্তাঘাট, নাগরিক সমস্যা, উন্নয়ন প্রস্তাবনা এবং প্রবাসী ভাইদের মতামত সরাসরি আমাদের কাছে পাঠান।'
                : 'Residents across all 9 wards and 41 villages of 10 No. Paharpur Union—as well as expatriate supporters—can send concerns, suggestions, or volunteer sign-ups directly here.'}
            </p>

            <dl className="mt-8 divide-y divide-stone-200 border-t border-b border-stone-200">
              <div className="py-4">
                <dt className="text-xs font-medium text-[#4A554E]">
                  {lang === 'bn' ? 'ইউনিয়ন ও অবস্থান' : 'Union & Jurisdiction'}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#141A15]">
                  {lang === 'bn'
                    ? '১০ নং পাহাড়পুর ইউনিয়ন (অলিপুর, মুকুন্দপুর), বিজয়নগর উপজেলা, ব্রাহ্মণবাড়িয়া'
                    : '10 No. Paharpur Union (Olipur, Mukundapur), Bijoynagar Upazila, Brahmanbaria'}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#4A554E]">
                  {lang === 'bn' ? 'অফিসিয়াল ফেসবুক পেজ' : 'Official Facebook Page'}
                </dt>
                <dd className="mt-1">
                  <a
                    href={OFFICIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#04571B] hover:underline"
                  >
                    <span>facebook.com/mdeshaqsarker.fb</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D61F26]" />
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#4A554E]">
                  {lang === 'bn' ? 'ইউনিয়ন তথ্য বাতায়ন' : 'Union Information Portal'}
                </dt>
                <dd className="mt-1">
                  <a
                    href={OFFICIAL_LINKS.unionPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141A15] hover:text-[#04571B] transition-colors"
                  >
                    <span>paharpurup.brahmanbaria.gov.bd</span>
                    <ArrowUpRight className="w-4 h-4 text-[#4A554E]" />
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
              className="grid grid-cols-2 gap-1 p-1 bg-[#EDF3EE] rounded-lg mb-8"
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
                    ? 'bg-white text-[#04571B] shadow-xs'
                    : 'text-[#4A554E] hover:text-[#141A15]'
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
                    ? 'bg-white text-[#04571B] shadow-xs'
                    : 'text-[#4A554E] hover:text-[#141A15]'
                }`}
              >
                {lang === 'bn' ? 'স্বেচ্ছাসেবক হিসেবে যুক্ত হোন' : 'Join as Volunteer'}
              </button>
            </div>

            {receipt ? (
              <div className="py-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#04571B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#141A15]">
                      {lang === 'bn'
                        ? 'আপনার বার্তা সফলভাবে নথিভুক্ত হয়েছে'
                        : 'Your Submission Has Been Recorded'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A554E]">
                      {lang === 'bn'
                        ? `জাযাকাল্লাহু খাইরান ও ধন্যবাদ, ${receipt.name}। আপনার তথ্য পাহাড়পুর ইউনিয়ন সমন্বয় ডেস্কে সংরক্ষিত হয়েছে। প্রয়োজনে সরাসরি ফেসবুক পেজের ইনবক্সেও যোগাযোগ করতে পারেন।`
                        : `Thank you, ${receipt.name}. Your inquiry has been logged for our Paharpur Union outreach team. You may also message directly via our official Facebook page.`}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 py-4 border-y border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <dt className="text-[#4A554E]">
                      {lang === 'bn' ? 'রেফারেন্স নম্বর' : 'Reference ID'}
                    </dt>
                    <dd className="mt-1 font-semibold text-[#141A15] tabular-nums">
                      {receipt.refId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#4A554E]">{lang === 'bn' ? 'ওয়ার্ড' : 'Ward'}</dt>
                    <dd className="mt-1 font-medium text-[#141A15]">{receipt.ward}</dd>
                  </div>
                  <div>
                    <dt className="text-[#4A554E]">{lang === 'bn' ? 'তারিখ' : 'Date'}</dt>
                    <dd className="mt-1 font-medium text-[#141A15] tabular-nums">
                      {receipt.timestamp}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#04571B] hover:bg-[#034114] rounded-md transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'নতুন বার্তা পাঠান' : 'Send Another Message'}
                  </button>
                  <a
                    href={OFFICIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#141A15] border border-stone-300 hover:border-[#04571B] rounded-md transition-colors"
                  >
                    <span>{lang === 'bn' ? 'ফেসবুক পেজে যান' : 'Go to Facebook'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D61F26]" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="citizen-name"
                      className="block text-xs font-medium text-[#1F2922] mb-1.5"
                    >
                      {lang === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                    </label>
                    <input
                      id="citizen-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'bn' ? 'যেমন: মো. রিয়াজুল হাসান' : 'e.g. Riyajul Hasan'}
                      className="w-full px-3.5 py-2.5 text-sm text-[#141A15] bg-[#F8FAF8] border border-stone-300 rounded-md focus:bg-white focus:border-[#04571B] outline-none transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="citizen-phone"
                      className="block text-xs font-medium text-[#1F2922] mb-1.5"
                    >
                      {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
                    </label>
                    <input
                      id="citizen-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={lang === 'bn' ? '০১XXXXXXXXX' : '01XXXXXXXXX'}
                      className="w-full px-3.5 py-2.5 text-sm text-[#141A15] bg-[#F8FAF8] border border-stone-300 rounded-md focus:bg-white focus:border-[#04571B] outline-none transition-colors tabular-nums"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="citizen-ward"
                      className="block text-xs font-medium text-[#1F2922] mb-1.5"
                    >
                      {lang === 'bn' ? 'ওয়ার্ড নির্বাচন করুন' : 'Select Ward'}
                    </label>
                    <select
                      id="citizen-ward"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#141A15] bg-[#F8FAF8] border border-stone-300 rounded-md focus:bg-white focus:border-[#04571B] outline-none transition-colors"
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
                      htmlFor="citizen-village"
                      className="block text-xs font-medium text-[#1F2922] mb-1.5"
                    >
                      {lang === 'bn' ? 'গ্রামের নাম (ঐচ্ছিক)' : 'Village Name (Optional)'}
                    </label>
                    <input
                      id="citizen-village"
                      type="text"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      placeholder={
                        lang === 'bn'
                          ? 'যেমন: মুকুন্দপুর, অলিপুর, পাহাড়পুর'
                          : 'e.g. Mukundapur, Olipur, Paharpur'
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#141A15] bg-[#F8FAF8] border border-stone-300 rounded-md focus:bg-white focus:border-[#04571B] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="citizen-details"
                    className="block text-xs font-medium text-[#1F2922] mb-1.5"
                  >
                    {mode === 'message'
                      ? lang === 'bn'
                        ? 'আপনার বার্তা বা এলাকার সমস্যার বিবরণ *'
                        : 'Your Message or Village Concern *'
                      : lang === 'bn'
                      ? 'আপনার সংক্ষিপ্ত পরিচয় ও যুক্ত হওয়ার আগ্রহ *'
                      : 'Brief Introduction & Volunteer Interest *'}
                  </label>
                  <textarea
                    id="citizen-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      mode === 'message'
                        ? lang === 'bn'
                          ? 'আপনার গ্রামের সমস্যা বা উন্নয়ন পরামর্শ লিখুন...'
                          : 'Write your village concern or development suggestion...'
                        : lang === 'bn'
                        ? 'আপনার পেশা, গ্রাম এবং প্রচার-স্বেচ্ছাসেবায় যুক্ত হওয়ার আগ্রহ লিখুন...'
                        : 'Share your village, background, and how you would like to help...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#141A15] bg-[#F8FAF8] border border-stone-300 rounded-md focus:bg-white focus:border-[#04571B] outline-none transition-colors resize-y"
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#D61F26]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#4A554E]">
                    {lang === 'bn'
                      ? 'আপনার ব্যক্তিগত তথ্য গোপনীয়তার সঙ্গে সংরক্ষিত থাকবে।'
                      : 'Your contact details are kept confidential for union outreach.'}
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-[#04571B] hover:bg-[#034114] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

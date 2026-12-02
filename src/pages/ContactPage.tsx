import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ClipboardList,
  Trash2,
  Send,
  Truck,
  Sliders,
  Printer,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useQuoteCart } from '../context/QuoteCartContext';

interface SubmittedQuote {
  refId: string;
  date: string;
  customerName: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  trenchDepth: string;
  deliveryZip: string;
  message: string;
  items: { name: string; configurationSummary: string; quantity: number }[];
  plainText: string;
  emailedDirect: boolean;
}

export function ContactPage() {
  const { items, removeItem, clearCart } = useQuoteCart();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Aluminum Trench Box Quote');
  const [trenchDepth, setTrenchDepth] = useState('5–8 ft');
  const [deliveryZip, setDeliveryZip] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedQuote | null>(null);

  const buildPlainTextSummary = (refId: string) => {
    const cartLines =
      items.length > 0
        ? items
            .map((i) => `- ${i.quantity}x ${i.name} (${i.configurationSummary})`)
            .join('\n')
        : '- General consultation / no cart items attached';

    return [
      `TRENCH SYSTEM CONTROL LLC — QUOTE REQUEST (${refId})`,
      `Date: ${new Date().toLocaleDateString()}`,
      `--------------------------------------------------`,
      `Name: ${firstName} ${lastName}`,
      `Company/Municipality: ${company || 'N/A'}`,
      `Email: ${email}`,
      `Phone: ${phone || 'N/A'}`,
      `Inquiry Type: ${inquiryType}`,
      `Typical Trench Depth: ${trenchDepth}`,
      `Delivery ZIP: ${deliveryZip || 'Winder, GA Pickup / TBD'}`,
      '',
      'Configured Equipment:',
      cartLines,
      '',
      `Project Notes: ${message || 'None'}`,
    ].join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const refId = `TSC-${Math.floor(100000 + Math.random() * 900000)}`;
    const plainText = buildPlainTextSummary(refId);
    const snapshotItems = items.map((i) => ({
      name: i.name,
      configurationSummary: i.configurationSummary,
      quantity: i.quantity,
    }));

    let emailedDirect = false;
    try {
      // Zero-backend live email delivery via FormSubmit (activates on first submission to sales@shoringusa.com)
      const res = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `TSC Quote Request (${refId}) — ${firstName} ${lastName}`,
          reference: refId,
          name: `${firstName} ${lastName}`,
          company: company || 'N/A',
          email,
          phone,
          inquiryType,
          trenchDepth,
          deliveryZip: deliveryZip || 'Pickup / TBD',
          equipment:
            snapshotItems
              .map((i) => `${i.quantity}x ${i.name} [${i.configurationSummary}]`)
              .join(' | ') || 'General Inquiry',
          message: message || 'None',
        }),
      });
      if (res.ok) emailedDirect = true;
    } catch {
      // Graceful offline/sandbox fallback — printable & mailto quote sheet always works
    }

    setSubmitted({
      refId,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      customerName: `${firstName} ${lastName}`.trim(),
      company: company || 'N/A',
      email,
      phone,
      inquiryType,
      trenchDepth,
      deliveryZip: deliveryZip || 'Winder, GA Pickup / TBD',
      message,
      items: snapshotItems,
      plainText,
      emailedDirect,
    });

    clearCart();
    setIsSubmitting(false);
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const mailtoDirectHref = submitted
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `TSC Quote Request (${submitted.refId}) — ${submitted.customerName}`
      )}&body=${encodeURIComponent(submitted.plainText)}`
    : COMPANY_INFO.emailHref;

  return (
    <div className="w-full bg-[#F3F5F8] min-h-screen">
      {/* Header */}
      <section className="bg-[#121A45] text-white pt-16 pb-14 sm:pt-20 sm:pb-16 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
            Factory-Direct Sales &amp; Engineering Consultation
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
            Request a Fast Trench Box Quote
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Whether you need a single 4&apos;×7&apos; aluminum trench box, a municipal fleet
            package, custom steel shoring, or shop repair — our Winder, GA team delivers straight
            answers and fast nationwide freight quotes.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Factory Details */}
          <div className="lg:col-span-5 space-y-6 print:hidden">
            <div className="bg-[#121A45] text-white rounded-2xl p-7 space-y-6 shadow-xl">
              <div>
                <span className="text-xs font-mono uppercase text-[#F08B33] font-semibold">
                  Speak Directly With the Manufacturer
                </span>
                <h2 className="font-display uppercase text-2xl font-bold mt-1">
                  Trench System Control LLC
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#DE781E] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Direct Phone</div>
                    <div className="font-display text-xl font-bold text-white tracking-wide">
                      {COMPANY_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#24379A] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Sales &amp; Quotes Email</div>
                    <div className="font-semibold text-white">{COMPANY_INFO.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5">
                  <div className="w-10 h-10 rounded-lg bg-[#24379A] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Georgia Manufacturing Facility</div>
                    <div className="font-semibold text-white">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5">
                  <div className="w-10 h-10 rounded-lg bg-[#24379A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Shop &amp; Office Hours</div>
                    <div className="font-semibold text-white">{COMPANY_INFO.hours}</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center gap-3 text-xs text-slate-300">
                <Truck className="w-5 h-5 text-[#F08B33] shrink-0" />
                <span>
                  Local pickup in Winder, GA (Atlanta metro) plus fast LTL &amp; flatbed freight
                  nationwide.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Smart Project Quote Form + Printable PO-Ready Receipt */}
          <div className="lg:col-span-7 print:col-span-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="space-y-6">
                {/* Printable Header for Municipal / Purchasing Dept */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 print:hidden">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase text-emerald-700 font-bold">
                        Quote Reference: {submitted.refId} &bull; {submitted.date}
                      </span>
                      <h2 className="font-display uppercase text-3xl font-bold text-[#121A45] mt-0.5">
                        {submitted.emailedDirect
                          ? 'Quote Sent to Trench System Control!'
                          : 'Formal Quote Specification Ready'}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        {COMPANY_INFO.name} &bull; {COMPANY_INFO.fullAddress} &bull;{' '}
                        {COMPANY_INFO.phoneDisplay} &bull; {COMPANY_INFO.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Structured PO-Ready Quote Summary Card */}
                <div className="rounded-xl border border-slate-200 bg-[#F9FAFC] p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div>
                      <span className="text-slate-500 block">Contact:</span>
                      <strong className="text-[#121A45]">{submitted.customerName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Company / Municipality:</span>
                      <strong className="text-[#121A45]">{submitted.company}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Email / Phone:</span>
                      <strong className="text-[#121A45]">
                        {submitted.email} &bull; {submitted.phone}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Project / Depth / ZIP:</span>
                      <strong className="text-[#121A45]">
                        {submitted.inquiryType} ({submitted.trenchDepth}) &bull;{' '}
                        {submitted.deliveryZip}
                      </strong>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <div className="text-xs font-mono uppercase text-[#24379A] font-bold mb-2">
                      Itemized Shoring Schedule ({submitted.items.length})
                    </div>
                    {submitted.items.length === 0 ? (
                      <p className="text-xs text-slate-600">
                        General consultation / custom engineering inquiry.
                      </p>
                    ) : (
                      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
                        {submitted.items.map((item, idx) => (
                          <li key={idx} className="p-3 flex justify-between gap-4 text-xs sm:text-sm">
                            <div>
                              <div className="font-bold text-[#121A45]">{item.name}</div>
                              <div className="text-xs text-slate-600 mt-0.5">
                                {item.configurationSummary}
                              </div>
                            </div>
                            <span className="font-mono font-bold text-[#DE781E] shrink-0">
                              QTY {item.quantity}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {submitted.message && (
                    <div className="border-t border-slate-200 pt-3 text-xs sm:text-sm">
                      <span className="text-slate-500 block mb-0.5">Jobsite Notes:</span>
                      <p className="text-[#121A45]">{submitted.message}</p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 print:hidden">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 bg-[#121A45] hover:bg-[#24379A] text-white font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#F08B33]" />
                    Print / Save PDF Quote Sheet
                  </button>
                  <a
                    href={mailtoDirectHref}
                    className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email Copy to {COMPANY_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 bg-[#F3F5F8] hover:bg-[#E5E9F0] text-[#121A45] font-display uppercase tracking-wider text-sm font-bold px-4 py-3 rounded transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy Summary'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-xs font-semibold text-slate-600 hover:text-[#121A45] underline px-2 py-3 cursor-pointer"
                  >
                    New Quote
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Attached Quote Cart Items Preview */}
                <div className="rounded-xl bg-[#F3F5F8] border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 font-display uppercase text-sm font-bold text-[#121A45]">
                      <ClipboardList className="w-4 h-4 text-[#DE781E]" />
                      Attached Quote Cart Items ({items.length})
                    </div>
                    <Link
                      to="/configurator"
                      className="text-xs font-semibold text-[#24379A] hover:text-[#DE781E] inline-flex items-center gap-1"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      {items.length > 0 ? 'Add More' : 'Build a Box'}
                    </Link>
                  </div>

                  {items.length === 0 ? (
                    <p className="text-xs text-slate-600">
                      No specific items in your Quote Cart yet — fill out your project specs below
                      or use the Box Builder to attach an exact configuration.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <span className="font-bold text-[#121A45]">
                              {item.quantity}&times; {item.name}
                            </span>
                            <div className="text-slate-500 truncate">
                              {item.configurationSummary}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-slate-400 hover:text-red-600 p-1 cursor-pointer shrink-0"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="John"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Miller"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Company / Municipality
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="City Utilities / ABC Contracting"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(678) 555-0199"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Delivery ZIP Code (or Winder Pickup)
                    </label>
                    <input
                      type="text"
                      value={deliveryZip}
                      onChange={(e) => setDeliveryZip(e.target.value)}
                      placeholder="30680"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Project / Service Type
                    </label>
                    <select
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] bg-white focus:outline-none focus:border-[#24379A]"
                    >
                      <option>Aluminum Trench Box Quote</option>
                      <option>Spreaders &amp; Accessories Order</option>
                      <option>Custom Aluminum Shoring Design</option>
                      <option>Custom Steel Shoring Fabrication</option>
                      <option>Aluminum / Steel Shoring Repair</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Typical Excavation Depth
                    </label>
                    <select
                      value={trenchDepth}
                      onChange={(e) => setTrenchDepth(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] bg-white focus:outline-none focus:border-[#24379A]"
                    >
                      <option>Under 5 ft</option>
                      <option>5–8 ft</option>
                      <option>8–12 ft (Stackable)</option>
                      <option>Custom / Over 12 ft (Steel)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Jobsite Details, Custom Dimensions, or Timeline
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your excavator size, pipe clearance needs, custom spreader width, or repair notes..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#121A45] focus:outline-none focus:border-[#24379A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] disabled:opacity-60 text-white font-display uppercase tracking-wider text-base font-bold py-4 px-6 rounded-lg shadow-lg transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Generating &amp; Sending Quote...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Factory Quote Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

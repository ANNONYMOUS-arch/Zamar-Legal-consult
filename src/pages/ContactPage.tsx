import {useState, type FormEvent} from 'react';
import {
  MapPin,
  Phone,
  MessageSquare,
  Clock,
  AlertCircle,
  Loader2,
  Check,
  Copy,
  Edit3,
} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {OfficeLocationMap} from '../components/OfficeLocationMap';
import {FIRM_INFO, buildWhatsAppUrl} from '../data/firmData';

interface ContactFormState {
  name: string;
  contactInfo: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    contactInfo: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isPreparing, setIsPreparing] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (data: ContactFormState): ContactErrors => {
    const next: ContactErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const contact = data.contactInfo.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = /^\+?[0-9\s\-()]{8,18}$/.test(contact);
    if (!isEmail && !isPhone) {
      next.contactInfo = 'Please provide a valid phone number or email address.';
    }
    if (data.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject for your enquiry.';
    }
    if (data.message.trim().length < 10) {
      next.message = 'Please enter your message (at least 10 characters).';
    }
    return next;
  };

  const handleFieldChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsPreparing(true);
    const formatted = [
      `GENERAL CONTACT ENQUIRY — ${FIRM_INFO.name}`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone / Email: ${form.contactInfo.trim()}`,
      `Subject: ${form.subject.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    window.setTimeout(() => {
      setPreparedMessage(formatted);
      setIsPreparing(false);
      setCopied(false);
    }, 200);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHead
        title="Contact Us | Zamar Legal Consult and Associates"
        description="Contact Zamar Legal Consult and Associates at 29 Old Ewu Road, Akho, Irrua, Edo State, Nigeria. Call 0703 375 9430 or message via WhatsApp."
      />

      <section className="border-b border-[#E4DFD5] bg-[#0E1B33] py-14 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            Office & Enquiries
          </p>
          <h1
            className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{textWrap: 'balance'}}
          >
            Contact {FIRM_INFO.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Reach our Irrua office directly by telephone, WhatsApp, or in
            person at our Akho address.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Contact Info & Google Maps */}
            <div className="space-y-8 lg:col-span-6">
              <div className="rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#0E1B33]">
                  Office Details
                </h2>

                <dl className="mt-6 space-y-5 divide-y divide-[#E4DFD5]">
                  <div className="pt-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                      Firm Name
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-[#0E1B33]">
                      {FIRM_INFO.name}
                    </dd>
                  </div>

                  <div className="pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                      Office Address
                    </dt>
                    <dd className="mt-1.5 flex items-start gap-2.5 text-sm leading-relaxed text-[#1F2937]">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8D6E32]"
                        aria-hidden="true"
                      />
                      <address className="not-italic">
                        {FIRM_INFO.address}
                      </address>
                    </dd>
                  </div>

                  <div className="pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                      Telephone
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={FIRM_INFO.phoneHref}
                        className="inline-flex items-center gap-2 text-base font-semibold text-[#0E1B33] tabular-nums hover:text-[#8D6E32]"
                      >
                        <Phone
                          className="h-4 w-4 text-[#8D6E32]"
                          aria-hidden="true"
                        />
                        <span>{FIRM_INFO.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>

                  <div className="pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                      Consultation Hours
                    </dt>
                    <dd className="mt-1.5 flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8D6E32]"
                        aria-hidden="true"
                      />
                      <span>
                        Business and consultation hours are confirmed directly by
                        the firm upon enquiry.
                      </span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#E4DFD5] pt-6">
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0E1B33] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#162849] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-[#C2A25E]" aria-hidden="true" />
                    <span className="tabular-nums">
                      Call {FIRM_INFO.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={FIRM_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8D6E32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A68542] whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Office</span>
                  </a>
                </div>
              </div>

              <div>
                <h2 className="font-display mb-3 text-2xl font-semibold text-[#0E1B33]">
                  Location Map
                </h2>
                <OfficeLocationMap />
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div className="lg:col-span-6">
              {!preparedMessage ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#0E1B33]">
                    Send a General Enquiry
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4B5563]">
                    Complete this form to prepare a direct WhatsApp enquiry to
                    the firm’s office.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) =>
                          handleFieldChange('name', e.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Phone Number or Email Address
                      </label>
                      <input
                        id="contact-info"
                        name="contactInfo"
                        type="text"
                        value={form.contactInfo}
                        onChange={(e) =>
                          handleFieldChange('contactInfo', e.target.value)
                        }
                        aria-invalid={Boolean(errors.contactInfo)}
                        aria-describedby={
                          errors.contactInfo ? 'contact-info-error' : undefined
                        }
                        placeholder="e.g. 0803 000 0000 or name@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                      />
                      {errors.contactInfo && (
                        <p
                          id="contact-info-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contactInfo}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) =>
                          handleFieldChange('subject', e.target.value)
                        }
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={
                          errors.subject ? 'contact-subject-error' : undefined
                        }
                        placeholder="e.g. Property Title Enquiry"
                        className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                      />
                      {errors.subject && (
                        <p
                          id="contact-subject-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          handleFieldChange('message', e.target.value)
                        }
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'contact-message-error' : undefined
                        }
                        placeholder="How may our office assist you?"
                        className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#E4DFD5] pt-6">
                    <button
                      type="submit"
                      disabled={isPreparing}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0E1B33] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#162849] disabled:opacity-70 sm:w-auto"
                    >
                      {isPreparing ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Preparing Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>Prepare WhatsApp Message</span>
                        </>
                      )}
                    </button>

                    <p className="mt-4 text-xs leading-relaxed text-[#5C6470]">
                      {FIRM_INFO.disclaimer}
                    </p>
                  </div>
                </form>
              ) : (
                <div className="rounded-lg border border-[#C2A25E] bg-white p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                    Message Prepared
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold text-[#0E1B33]">
                    Send Your Enquiry via WhatsApp
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Click below to open WhatsApp with your prepared message for{' '}
                    {FIRM_INFO.name}.
                  </p>

                  <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-md border border-[#E4DFD5] bg-[#FAF8F4] p-4 font-sans text-xs leading-relaxed text-[#1F2937] sm:text-sm">
                    {preparedMessage}
                  </pre>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(preparedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0E1B33] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#162849] whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="h-4 w-4 text-[#C2A25E]" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E4DFD5] bg-white px-4 py-2.5 text-sm font-medium text-[#0E1B33] hover:bg-[#F3EFE6] whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreparedMessage(null)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E4DFD5] bg-white px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F3EFE6] whitespace-nowrap shrink-0"
                    >
                      <Edit3 className="h-4 w-4" aria-hidden="true" />
                      <span>Edit Message</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

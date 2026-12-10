import {useState, useMemo, type FormEvent} from 'react';
import {useSearchParams} from 'react-router';
import {
  MessageSquare,
  Check,
  Copy,
  AlertCircle,
  Loader2,
  Phone,
  Edit3,
} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {IllustrativeImage} from '../components/IllustrativeImage';
import {
  ALL_SERVICES,
  FIRM_INFO,
  ILLUSTRATIVE_IMAGES,
  PRACTICE_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/firmData';

interface AppointmentFormState {
  fullName: string;
  phone: string;
  email: string;
  legalArea: string;
  preferredDate: string;
  message: string;
}

type FormErrors = Partial<Record<keyof AppointmentFormState, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentsPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const initialLegalArea = useMemo(() => {
    if (ALL_SERVICES.includes(preselectedService)) {
      return preselectedService;
    }
    return '';
  }, [preselectedService]);

  const [form, setForm] = useState<AppointmentFormState>({
    fullName: '',
    phone: '',
    email: '',
    legalArea: initialLegalArea,
    preferredDate: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isPreparing, setIsPreparing] = useState(false);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = getTodayIsoDate();

  const validate = (data: AppointmentFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const cleanedPhone = data.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Please enter a valid telephone number (e.g. 0703 375 9430 or +234...).';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.legalArea.trim()) {
      nextErrors.legalArea = 'Please select the area of legal assistance.';
    }

    if (!data.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.';
    } else if (data.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }

    if (data.message.trim().length < 10) {
      nextErrors.message =
        'Please provide a brief enquiry summary (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof AppointmentFormState,
    value: string
  ) => {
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

    const formattedText = [
      `APPOINTMENT ENQUIRY — ${FIRM_INFO.name}`,
      '',
      `Full Name: ${form.fullName.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Area of Legal Assistance: ${form.legalArea}`,
      `Preferred Appointment Date: ${form.preferredDate}`,
      `Enquiry Summary: ${form.message.trim()}`,
      '',
      'Note: Requesting confirmation of availability from the firm.',
    ].join('\n');

    window.setTimeout(() => {
      setPreparedSummary(formattedText);
      setIsPreparing(false);
      setCopied(false);
    }, 250);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHead
        title="Appointment Enquiry | Zamar Legal Consult and Associates"
        description="Prepare an appointment enquiry for Zamar Legal Consult and Associates in Irrua, Edo State and submit it directly via WhatsApp."
      />

      <section className="border-b border-[#E4DFD5] bg-[#0E1B33] py-14 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            Schedule Consultation Enquiry
          </p>
          <h1
            className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{textWrap: 'balance'}}
          >
            Appointment Enquiry
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Complete the enquiry form below to format your consultation request
            for WhatsApp submission. Appointments are confirmed only after the
            firm reviews your request and responds.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Form / Prepared WhatsApp Enquiry Card */}
            <div className="lg:col-span-7">
              {!preparedSummary ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#0E1B33]">
                    Consultation Request Details
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4B5563]">
                    All fields are required so our office can review your
                    preferred date and practice area.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="appt-full-name"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Full Name
                      </label>
                      <input
                        id="appt-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) =>
                          handleFieldChange('fullName', e.target.value)
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'appt-full-name-error' : undefined
                        }
                        placeholder="Enter your full name"
                        className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                      />
                      {errors.fullName && (
                        <p
                          id="appt-full-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="appt-phone"
                          className="block text-sm font-medium text-[#111827]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="appt-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) =>
                            handleFieldChange('phone', e.target.value)
                          }
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'appt-phone-error' : undefined
                          }
                          placeholder="e.g. 0803 000 0000"
                          className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                        />
                        {errors.phone && (
                          <p
                            id="appt-phone-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="appt-email"
                          className="block text-sm font-medium text-[#111827]"
                        >
                          Email Address
                        </label>
                        <input
                          id="appt-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) =>
                            handleFieldChange('email', e.target.value)
                          }
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'appt-email-error' : undefined
                          }
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            id="appt-email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="appt-area"
                          className="block text-sm font-medium text-[#111827]"
                        >
                          Area of Legal Assistance
                        </label>
                        <select
                          id="appt-area"
                          name="legalArea"
                          value={form.legalArea}
                          onChange={(e) =>
                            handleFieldChange('legalArea', e.target.value)
                          }
                          aria-invalid={Boolean(errors.legalArea)}
                          aria-describedby={
                            errors.legalArea ? 'appt-area-error' : undefined
                          }
                          className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                        >
                          <option value="">Select a practice area or service</option>
                          {PRACTICE_CATEGORIES.map((cat) => (
                            <optgroup key={cat.id} label={cat.title}>
                              {cat.services.map((svc) => (
                                <option key={svc.name} value={svc.name}>
                                  {svc.name}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                          <option value="General Legal Enquiry">
                            General Legal Enquiry
                          </option>
                        </select>
                        {errors.legalArea && (
                          <p
                            id="appt-area-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.legalArea}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="appt-date"
                          className="block text-sm font-medium text-[#111827]"
                        >
                          Preferred Appointment Date
                        </label>
                        <input
                          id="appt-date"
                          name="preferredDate"
                          type="date"
                          min={todayIso}
                          value={form.preferredDate}
                          onChange={(e) =>
                            handleFieldChange('preferredDate', e.target.value)
                          }
                          aria-invalid={Boolean(errors.preferredDate)}
                          aria-describedby={
                            errors.preferredDate ? 'appt-date-error' : undefined
                          }
                          className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                        />
                        {errors.preferredDate && (
                          <p
                            id="appt-date-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.preferredDate}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="appt-message"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Brief Enquiry Message
                      </label>
                      <textarea
                        id="appt-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          handleFieldChange('message', e.target.value)
                        }
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'appt-message-error' : undefined
                        }
                        placeholder="Briefly describe the nature of the matter you wish to discuss. Please avoid sharing confidential evidentiary documents here."
                        className="mt-1.5 w-full rounded-md border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0E1B33] focus:bg-white focus:outline-none"
                      />
                      {errors.message && (
                        <p
                          id="appt-message-error"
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
                          <span>Preparing WhatsApp Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>Prepare Enquiry for WhatsApp</span>
                        </>
                      )}
                    </button>

                    <p className="mt-4 text-xs leading-relaxed text-[#5C6470]">
                      Submitting this form prepares your enquiry for WhatsApp.
                      Your appointment is not confirmed until Zamar Legal
                      Consult and Associates reviews your enquiry and confirms
                      availability.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="rounded-lg border border-[#C2A25E] bg-white p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                    Enquiry Ready to Send
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold text-[#0E1B33] sm:text-3xl">
                    Send Your Appointment Enquiry via WhatsApp
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Your details have been formatted below. Click the button to
                    open WhatsApp and send your enquiry to {FIRM_INFO.name} (
                    <span className="tabular-nums">{FIRM_INFO.phoneDisplay}</span>
                    ). Please note that your preferred date remains tentative
                    until confirmed directly by the firm.
                  </p>

                  <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-md border border-[#E4DFD5] bg-[#FAF8F4] p-4 font-sans text-xs leading-relaxed text-[#1F2937] sm:text-sm">
                    {preparedSummary}
                  </pre>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(preparedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0E1B33] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#162849] whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="h-4 w-4 text-[#C2A25E]" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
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
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreparedSummary(null)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E4DFD5] bg-white px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F3EFE6] whitespace-nowrap shrink-0"
                    >
                      <Edit3 className="h-4 w-4" aria-hidden="true" />
                      <span>Edit Enquiry</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Consultation Room Visual & Direct Alternatives */}
            <div className="space-y-6 lg:col-span-5">
              <IllustrativeImage
                src={ILLUSTRATIVE_IMAGES.consultationRoom}
                alt="Illustrative legal consultation room with walnut conference table"
                caption="Illustrative consultation room imagery — not a photograph of the firm’s physical premises."
                aspectClass="aspect-[4/3]"
                className="rounded-lg border border-[#E4DFD5] bg-white p-2"
              />

              <div className="rounded-lg border border-[#E4DFD5] bg-white p-6">
                <h3 className="font-display text-xl font-semibold text-[#0E1B33]">
                  Before Your Enquiry
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4B5563]">
                  <li>
                    An appointment enquiry does not establish a lawyer-client
                    relationship until formally accepted by the firm.
                  </li>
                  <li>
                    Consultation times and office hours are confirmed directly
                    by {FIRM_INFO.name} upon reviewing your preferred date.
                  </li>
                  <li>
                    For urgent telephone enquiries, call{' '}
                    <a
                      href={FIRM_INFO.phoneHref}
                      className="inline-flex items-center gap-1 font-semibold text-[#0E1B33] underline decoration-[#8D6E32] underline-offset-4 tabular-nums hover:text-[#8D6E32]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{FIRM_INFO.phoneDisplay}</span>
                    </a>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

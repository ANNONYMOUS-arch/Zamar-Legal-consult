import {Link} from 'react-router';
import {
  ArrowRight,
  Phone,
  MessageSquare,
  MapPin,
  Scale,
  FileText,
  ShieldCheck,
  Handshake,
} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {IllustrativeImage} from '../components/IllustrativeImage';
import {
  FIRM_INFO,
  ILLUSTRATIVE_IMAGES,
  PRACTICE_CATEGORIES,
} from '../data/firmData';

const SERVICE_PILLARS = [
  {
    icon: Scale,
    title: 'Broad Litigation & Advisory Scope',
    description:
      'Structured representation across civil, corporate, property, employment, environmental, criminal, and appellate matters from one Irrua-based practice.',
  },
  {
    icon: FileText,
    title: 'Early Case Assessments & Documentation',
    description:
      'Thorough review of facts, title records, agreements, powers of attorney, and wills so clients understand legal options before taking formal steps.',
  },
  {
    icon: Handshake,
    title: 'Settlement & Mediation Focus',
    description:
      'Where appropriate, pursuing practical legal settlements and mediation alongside courtroom advocacy to resolve disputes clearly and constructively.',
  },
  {
    icon: ShieldCheck,
    title: 'Accessible Local Representation',
    description:
      'Direct telephone, WhatsApp, and in-office appointment enquiry access in Akho, Irrua, including qualifying pro bono representation.',
  },
];

export function HomePage() {
  return (
    <>
      <PageHead
        title="Zamar Legal Consult and Associates | Legal Services in Irrua, Edo State"
        description="Zamar Legal Consult and Associates provides litigation, corporate, property, employment, criminal defence, and legal advisory services in Irrua, Edo State, Nigeria."
      />

      {/* Hero Section */}
      <section className="border-b border-[#E4DFD5] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8D6E32]">
                {FIRM_INFO.category} · Irrua, Edo State, Nigeria
              </p>

              <h1
                className="font-display mt-4 text-4xl font-semibold leading-[1.12] tracking-tight text-[#0E1B33] sm:text-5xl lg:text-[3.35rem]"
                style={{textWrap: 'balance'}}
              >
                Principled Legal Counsel and Representation in Edo State
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#374151] sm:text-lg">
                {FIRM_INFO.name} serves individuals, families, and organisations
                from Akho, Irrua across litigation, dispute resolution,
                commercial transactions, property documentation, and legal
                advisory services.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/appointments"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0E1B33] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors duration-150 hover:bg-[#162849] whitespace-nowrap shrink-0"
                >
                  <span>Request an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0E1B33]/30 bg-white px-5 py-3 text-sm font-semibold text-[#0E1B33] transition-colors duration-150 hover:border-[#0E1B33] hover:bg-[#F3EFE6] whitespace-nowrap shrink-0"
                >
                  <span>Contact Office</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <IllustrativeImage
                src={ILLUSTRATIVE_IMAGES.courthouseHero}
                alt="Illustrative classical courthouse colonnade in warm sunlight"
                caption="Illustrative architectural imagery representing formal legal practice."
                aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[400px]"
                className="h-full rounded-lg border border-[#E4DFD5] bg-white p-2"
                eager
              />
            </div>
          </div>

          {/* Grounded Contact & Firm Facts Ribbon */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#E4DFD5] rounded-lg border border-[#E4DFD5] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                Office Address
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-[#1F2937]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0E1B33]"
                  aria-hidden="true"
                />
                <span>{FIRM_INFO.address}</span>
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                Direct Telephone
              </p>
              <p className="mt-1.5">
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-base font-semibold text-[#0E1B33] tabular-nums hover:text-[#8D6E32]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{FIRM_INFO.phoneDisplay}</span>
                </a>
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                WhatsApp Enquiries
              </p>
              <p className="mt-1.5">
                <a
                  href={FIRM_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-[#0E1B33] hover:text-[#8D6E32]"
                >
                  <MessageSquare
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Message Office on WhatsApp</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Practice Areas */}
      <section className="border-b border-[#E4DFD5] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E4DFD5] pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8D6E32]">
                Practice Directory
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#0E1B33] sm:text-4xl">
                Areas of Legal Practice
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                Our listed services span six structured practice divisions
                covering contentious litigation, commercial matters, real
                property, workplace disputes, and preventive documentation.
              </p>
            </div>

            <Link
              to="/practice-areas"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1B33] underline decoration-[#8D6E32] underline-offset-4 transition-colors hover:text-[#8D6E32] whitespace-nowrap shrink-0"
            >
              <span>View all 20 services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] p-6 transition-colors duration-150 hover:border-[#C2A25E]"
              >
                <div>
                  <span className="font-sans text-xs font-semibold tracking-widest text-[#8D6E32] tabular-nums">
                    {category.index}.
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#0E1B33]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {category.overview}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-[#E4DFD5] pt-4 text-sm text-[#1F2937]">
                    {category.services.map((service) => (
                      <li key={service.name} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 bg-[#8D6E32]"
                          aria-hidden="true"
                        />
                        <span>{service.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={`/practice-areas#${category.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E1B33] transition-colors hover:text-[#8D6E32]"
                  >
                    <span>Explore division</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Strictly Verifiable General Service Commitments */}
      <section className="border-b border-[#E4DFD5] bg-[#FAF8F4] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8D6E32]">
                Our Approach
              </p>
              <h2
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#0E1B33] sm:text-4xl"
                style={{textWrap: 'balance'}}
              >
                Why Clients Consult Zamar Legal Consult and Associates
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Whether reviewing a land title, structuring a commercial
                agreement, or preparing for contested proceedings, our focus
                remains clear analysis, respectful communication, and diligent
                preparation.
              </p>

              <IllustrativeImage
                src={ILLUSTRATIVE_IMAGES.lawLibrary}
                alt="Illustrative law library shelves with bound legal volumes"
                caption="Illustrative law library imagery."
                aspectClass="aspect-[4/3]"
                className="mt-8 rounded-lg border border-[#E4DFD5] bg-white p-2"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:content-center">
              {SERVICE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-lg border border-[#E4DFD5] bg-white p-6"
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-5 w-5 text-[#8D6E32]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[#6B7280] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-[#0E1B33]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Clear Call-to-Action Section */}
      <section className="bg-[#0E1B33] py-16 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            Speak With Our Office
          </p>
          <h2
            className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Arrange an Appointment Enquiry in Irrua
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            Submit an appointment enquiry online to prepare your matter summary
            for WhatsApp review, or contact our office directly by telephone.
            Appointments are scheduled upon confirmation by the firm.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/appointments"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8D6E32] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A68542] whitespace-nowrap shrink-0"
            >
              <span>Prepare Appointment Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={FIRM_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#C2A25E] hover:bg-white/5 whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 text-[#C2A25E]" aria-hidden="true" />
              <span className="tabular-nums">Call {FIRM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

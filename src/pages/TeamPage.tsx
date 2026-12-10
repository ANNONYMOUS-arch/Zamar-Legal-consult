import {Link} from 'react-router';
import {ArrowRight, Phone, MessageSquare, Info} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {IllustrativeImage} from '../components/IllustrativeImage';
import {FIRM_INFO, ILLUSTRATIVE_IMAGES} from '../data/firmData';

export function TeamPage() {
  return (
    <>
      <PageHead
        title="Our Team | Zamar Legal Consult and Associates"
        description="Team and consultation assignment information for Zamar Legal Consult and Associates in Irrua, Edo State, Nigeria."
      />

      <section className="border-b border-[#E4DFD5] bg-[#0E1B33] py-14 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            Firm Personnel & Practice Governance
          </p>
          <h1
            className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{textWrap: 'balance'}}
          >
            Our Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Information regarding the firm’s legal practitioners and
            consultation assignments.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#E4DFD5] bg-white p-7 sm:p-10">
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-1 h-5 w-5 shrink-0 text-[#8D6E32]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#0E1B33] sm:text-3xl">
                      Practitioner Information Provided Upon Direct Enquiry
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#374151]">
                      Verified individual lawyer names, professional titles,
                      qualifications, and practising credentials for{' '}
                      {FIRM_INFO.name} are not published on this website until
                      confirmed directly by the firm’s management.
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-[#374151]">
                      Prospective clients may request verified team profiles and
                      practitioner credentials directly from our office in
                      Akho, Irrua before formal instruction or representation.
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#E4DFD5] pt-7">
                  <h3 className="font-display text-xl font-semibold text-[#0E1B33]">
                    How Consultation Enquiries Are Handled
                  </h3>
                  <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#4B5563]">
                    <li className="flex gap-3">
                      <span className="font-semibold text-[#8D6E32] tabular-nums">
                        01.
                      </span>
                      <span>
                        Submit your enquiry details via the Appointment Enquiry
                        page, telephone, or WhatsApp.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold text-[#8D6E32] tabular-nums">
                        02.
                      </span>
                      <span>
                        The firm reviews the subject matter and confirms
                        practitioner availability and appointment timing.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold text-[#8D6E32] tabular-nums">
                        03.
                      </span>
                      <span>
                        Relevant practitioner information and formal engagement
                        terms are shared directly prior to representation.
                      </span>
                    </li>
                  </ol>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/appointments"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0E1B33] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#162849] whitespace-nowrap shrink-0"
                  >
                    <span>Request Team & Consultation Info</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={FIRM_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E4DFD5] bg-[#FAF8F4] px-5 py-2.5 text-sm font-semibold text-[#0E1B33] transition-colors hover:border-[#C2A25E] whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="h-4 w-4 text-[#8D6E32]" aria-hidden="true" />
                    <span>WhatsApp Office</span>
                  </a>
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E4DFD5] bg-[#FAF8F4] px-5 py-2.5 text-sm font-semibold text-[#0E1B33] transition-colors hover:border-[#C2A25E] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-[#8D6E32]" aria-hidden="true" />
                    <span className="tabular-nums">{FIRM_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <IllustrativeImage
                src={ILLUSTRATIVE_IMAGES.scalesOfJustice}
                alt="Illustrative bronze scales of justice on honed dark stone beside legal books"
                caption="Illustrative legal imagery. No stock images are used to represent firm personnel."
                aspectClass="aspect-[4/3]"
                className="rounded-lg border border-[#E4DFD5] bg-white p-2"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

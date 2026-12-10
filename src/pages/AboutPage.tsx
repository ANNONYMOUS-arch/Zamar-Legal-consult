import {Link} from 'react-router';
import {ArrowRight, MapPin, Phone} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {IllustrativeImage} from '../components/IllustrativeImage';
import {FIRM_INFO, ILLUSTRATIVE_IMAGES} from '../data/firmData';

const VALUES = [
  {
    index: '01',
    title: 'Clarity and Thoroughness',
    body: 'We prioritise careful review of underlying documents, facts, and procedural rules so clients receive clear, structured legal options.',
  },
  {
    index: '02',
    title: 'Confidentiality and Trust',
    body: 'Every client enquiry and consultation is approached with strict professional discretion and respect for sensitive personal or commercial records.',
  },
  {
    index: '03',
    title: 'Balanced Dispute Resolution',
    body: 'Whether advocating in court or facilitating mediation and formal settlements, we aim for durable resolutions aligned with our clients’ legal interests.',
  },
  {
    index: '04',
    title: 'Community Access and Pro Bono Service',
    body: 'Alongside fee-based legal representation, the firm maintains a commitment to qualifying pro bono representation within its stated services.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageHead
        title="About Us | Zamar Legal Consult and Associates"
        description="Learn about Zamar Legal Consult and Associates, our legal service focus, mission, and core values in Irrua, Edo State, Nigeria."
      />

      {/* Page Header */}
      <section className="border-b border-[#E4DFD5] bg-[#0E1B33] py-14 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            About the Firm
          </p>
          <h1
            className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{textWrap: 'balance'}}
          >
            {FIRM_INFO.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            A legal services practice located at {FIRM_INFO.address}, dedicated
            to principled advocacy, legal documentation, and practical advisory
            support.
          </p>
        </div>
      </section>

      {/* Firm Focus & Illustrative Imagery */}
      <section className="border-b border-[#E4DFD5] bg-[#FAF8F4] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8D6E32]">
                Legal Services Focus
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#0E1B33] sm:text-4xl">
                Serving Individuals, Businesses, and Institutions
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#374151]">
                <p>
                  {FIRM_INFO.name} provides focused legal services across civil
                  and commercial litigation, appellate advocacy, criminal
                  defence, real property title and dispute matters, employment
                  and labour representation, education litigation, and
                  preventive legal documentation.
                </p>
                <p>
                  From early case assessments and general legal advice to formal
                  instruments such as Wills and Powers of Attorney, our work is
                  structured to help clients navigate legal obligations and
                  disputes with clarity.
                </p>
                <p>
                  Where matters can be resolved outside contested trials, we
                  support clients through mediation and negotiated legal
                  settlements; where courtroom representation is required, we
                  prepare and present matters diligently.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E4DFD5] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                    Registered Office Location
                  </p>
                  <p className="mt-1.5 flex items-start gap-2 text-sm text-[#1F2937]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0E1B33]"
                      aria-hidden="true"
                    />
                    <span>{FIRM_INFO.address}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                    Telephone Enquiries
                  </p>
                  <p className="mt-1.5">
                    <a
                      href={FIRM_INFO.phoneHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1B33] tabular-nums hover:text-[#8D6E32]"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{FIRM_INFO.phoneDisplay}</span>
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <IllustrativeImage
                src={ILLUSTRATIVE_IMAGES.lawLibrary}
                alt="Illustrative law library shelving and reference books"
                caption="Illustrative imagery — not a photograph of the firm’s physical premises."
                aspectClass="aspect-[4/3]"
                className="rounded-lg border border-[#E4DFD5] bg-white p-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="border-b border-[#E4DFD5] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8D6E32]">
              Mission & Principles
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#0E1B33] sm:text-4xl">
              Our Mission and Core Values
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Our mission is to provide accessible, carefully reasoned, and
              dependable legal services to clients in Irrua and beyond—upholding
              fairness, preparation, and respect in every engagement.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VALUES.map((val) => (
              <div
                key={val.index}
                className="rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] p-7"
              >
                <span className="text-xs font-semibold tracking-widest text-[#8D6E32] tabular-nums">
                  {val.index}.
                </span>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#0E1B33]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {val.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] p-7">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0E1B33]">
                Explore Our Listed Practice Areas
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Review all twenty legal services organised across six core
                practice divisions.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/practice-areas"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0E1B33] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#162849] whitespace-nowrap shrink-0"
              >
                <span>View Practice Areas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/appointments"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0E1B33]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#0E1B33] transition-colors hover:bg-[#F3EFE6] whitespace-nowrap shrink-0"
              >
                <span>Appointment Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

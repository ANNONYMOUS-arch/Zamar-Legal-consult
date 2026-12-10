import {useState} from 'react';
import {Link} from 'react-router';
import {ArrowRight, BookOpen, X} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {IllustrativeImage} from '../components/IllustrativeImage';
import {
  FIRM_INFO,
  ILLUSTRATIVE_IMAGES,
  LEGAL_RESOURCES,
  type LegalResourceArticle,
} from '../data/firmData';

const TOPICS = [
  'All Topics',
  'Property Law',
  'Business & Contracts',
  'Employment & Labour',
  'Dispute Resolution',
];

export function ResourcesPage() {
  const [activeTopic, setActiveTopic] = useState<string>('All Topics');
  const [activeArticle, setActiveArticle] =
    useState<LegalResourceArticle | null>(null);

  const filteredArticles =
    activeTopic === 'All Topics'
      ? LEGAL_RESOURCES
      : LEGAL_RESOURCES.filter((a) => a.category === activeTopic);

  return (
    <>
      <PageHead
        title="Legal Resources | Zamar Legal Consult and Associates"
        description="Educational legal guides on Nigerian property documentation, business agreements, employment rights, and dispute resolution. General information only."
      />

      <section className="border-b border-[#E4DFD5] bg-[#0E1B33] py-14 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            Educational Legal Information
          </p>
          <h1
            className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{textWrap: 'balance'}}
          >
            Legal Resources
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Introductory educational notes on common legal concepts in Nigeria,
            prepared to assist general understanding prior to formal legal
            consultation.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Mandatory Non-Advice Notice */}
          <div className="rounded-lg border border-[#C2A25E]/60 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
              Important Legal Information Notice
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#374151]">
              The materials below are clearly labelled sample educational
              resources intended strictly as general legal information. They do
              not constitute personalised legal advice for any specific matter,
              and reading or relying on them does not establish a lawyer-client
              relationship with {FIRM_INFO.name}.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 border-b border-[#E4DFD5] pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                Browse by Topic
              </p>
              <div
                role="tablist"
                aria-label="Filter legal resource articles by topic"
                className="mt-3 flex flex-wrap gap-2"
              >
                {TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    role="tab"
                    aria-selected={activeTopic === topic}
                    onClick={() => setActiveTopic(topic)}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTopic === topic
                        ? 'bg-[#0E1B33] text-[#FAF8F4]'
                        : 'border border-[#E4DFD5] bg-white text-[#374151] hover:border-[#C2A25E] hover:text-[#0E1B33]'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <IllustrativeImage
                src={ILLUSTRATIVE_IMAGES.legalDesk}
                alt="Illustrative legal brief paper, navy folder, and brass pen on a wooden desk"
                caption="Illustrative editorial imagery."
                aspectClass="aspect-[16/9]"
                className="rounded-lg border border-[#E4DFD5] bg-white p-1.5"
              />
            </div>
          </div>

          {/* Sample Educational Article Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-7"
              >
                <div>
                  {/* Zero-pill metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6470]">
                    <span className="font-semibold text-[#8D6E32]">
                      Sample Educational Guide
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="font-display mt-3 text-2xl font-semibold leading-snug text-[#0E1B33]">
                    {article.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4DFD5] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0E1B33] transition-colors hover:text-[#8D6E32]"
                  >
                    <BookOpen className="h-4 w-4 text-[#8D6E32]" aria-hidden="true" />
                    <span>Read Educational Guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Full Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-article-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091224]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E4DFD5] bg-[#FAF8F4] p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4DFD5] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6470]">
                  <span className="font-semibold text-[#8D6E32]">
                    Sample Educational Guide
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h2
                  id="modal-article-title"
                  className="font-display mt-2 text-2xl font-semibold text-[#0E1B33] sm:text-3xl"
                >
                  {activeArticle.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E4DFD5] bg-white text-[#0E1B33] hover:bg-[#F3EFE6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {activeArticle.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-display text-xl font-semibold text-[#0E1B33]">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151] sm:text-base">
                    {section.body}
                  </p>
                </div>
              ))}

              <div className="rounded-md border border-[#E4DFD5] bg-white p-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8D6E32]">
                  Key General Takeaways
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#1F2937]">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8D6E32]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="border-t border-[#E4DFD5] pt-4 text-xs leading-relaxed text-[#5C6470]">
                {FIRM_INFO.disclaimer}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  to="/appointments"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0E1B33] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162849]"
                >
                  <span>Enquire About a Legal Matter</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex min-h-[42px] items-center rounded-md border border-[#E4DFD5] bg-white px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F3EFE6]"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

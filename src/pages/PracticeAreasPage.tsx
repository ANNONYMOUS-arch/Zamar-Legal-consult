import {useState, useEffect} from 'react';
import {Link, useLocation} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {PageHead} from '../components/PageHead';
import {PRACTICE_CATEGORIES} from '../data/firmData';

export function PracticeAreasPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const {hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const exists = PRACTICE_CATEGORIES.some((c) => c.id === targetId);
      if (exists) {
        setSelectedCategory(targetId);
      }
    }
  }, [hash]);

  const visibleCategories =
    selectedCategory === 'all'
      ? PRACTICE_CATEGORIES
      : PRACTICE_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <>
      <PageHead
        title="Practice Areas | Zamar Legal Consult and Associates"
        description="Explore all legal services offered by Zamar Legal Consult and Associates across litigation, corporate law, property, employment, criminal defence, and advisory."
      />

      <section className="border-b border-[#E4DFD5] bg-[#0E1B33] py-14 text-[#FAF8F4] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2A25E]">
            Services & Representation
          </p>
          <h1
            className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{textWrap: 'balance'}}
          >
            Practice Areas
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            All listed legal services provided by Zamar Legal Consult and
            Associates, organised into six focused practice categories.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter practice area categories"
            className="flex flex-wrap gap-2 border-b border-[#E4DFD5] pb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#0E1B33] text-[#FAF8F4]'
                  : 'border border-[#E4DFD5] bg-white text-[#374151] hover:border-[#C2A25E] hover:text-[#0E1B33]'
              }`}
            >
              All Categories (6)
            </button>
            {PRACTICE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category.id
                    ? 'bg-[#0E1B33] text-[#FAF8F4]'
                    : 'border border-[#E4DFD5] bg-white text-[#374151] hover:border-[#C2A25E] hover:text-[#0E1B33]'
                }`}
              >
                {category.index}. {category.title}
              </button>
            ))}
          </div>

          {/* Categories & Services */}
          <div className="mt-10 space-y-12">
            {visibleCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`heading-${category.id}`}
                className="rounded-lg border border-[#E4DFD5] bg-white p-6 sm:p-8"
              >
                <div className="border-b border-[#E4DFD5] pb-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8D6E32] tabular-nums">
                    Division {category.index}
                  </p>
                  <h2
                    id={`heading-${category.id}`}
                    className="font-display mt-1.5 text-2xl font-semibold text-[#0E1B33] sm:text-3xl"
                  >
                    {category.title}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {category.overview}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {category.services.map((service) => (
                    <div
                      key={service.name}
                      className="flex flex-col justify-between rounded-md border border-[#E4DFD5] bg-[#FAF8F4] p-5"
                    >
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#0E1B33]">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                          {service.summary}
                        </p>
                      </div>
                      <div className="mt-4 pt-2">
                        <Link
                          to={`/appointments?service=${encodeURIComponent(service.name)}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0E1B33] transition-colors hover:text-[#8D6E32]"
                        >
                          <span>Enquire about {service.name}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import {useState, useEffect, type ReactNode} from 'react';
import {Link, NavLink, useLocation} from 'react-router';
import {Menu, X, Phone, MessageSquare, MapPin} from 'lucide-react';
import {FIRM_INFO} from '../data/firmData';

interface LayoutProps {
  children: ReactNode;
  quotaBannerVisible?: boolean;
}

const NAV_LINKS = [
  {to: '/', label: 'Home'},
  {to: '/about', label: 'About'},
  {to: '/practice-areas', label: 'Practice Areas'},
  {to: '/team', label: 'Our Team'},
  {to: '/resources', label: 'Resources'},
  {to: '/contact', label: 'Contact'},
];

export function Layout({children, quotaBannerVisible = false}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {pathname} = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#111827]">
      {quotaBannerVisible && (
        <div
          role="status"
          className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900 md:text-sm"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0E1B33] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top Bar: 3-Zone Header Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E4DFD5] bg-[#FAF8F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display whitespace-nowrap shrink-0 text-xl font-semibold tracking-tight text-[#0E1B33] transition-colors hover:text-[#8D6E32] sm:text-2xl"
          >
            {FIRM_INFO.shortName}
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({isActive}) =>
                  `whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'border-[#8D6E32] text-[#0E1B33]'
                      : 'border-transparent text-[#4B5563] hover:border-[#C2A25E]/60 hover:text-[#0E1B33]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/appointments"
              className="hidden whitespace-nowrap shrink-0 rounded-md bg-[#0E1B33] px-4 py-2 text-sm font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#162849] sm:inline-flex"
            >
              Appointments
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4DFD5] bg-white text-[#0E1B33] transition-colors hover:bg-[#F3EFE6] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="border-t border-[#E4DFD5] bg-[#FAF8F4] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({isActive}) =>
                    `flex min-h-[44px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0E1B33] text-[#FAF8F4]'
                        : 'text-[#1F2937] hover:bg-[#F3EFE6]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/appointments"
                className={({isActive}) =>
                  `mt-2 flex min-h-[44px] items-center justify-center rounded-md border px-4 text-base font-medium transition-colors ${
                    isActive
                      ? 'border-[#0E1B33] bg-[#0E1B33] text-[#FAF8F4]'
                      : 'border-[#0E1B33] bg-[#0E1B33] text-[#FAF8F4] hover:bg-[#162849]'
                  }`
                }
              >
                Appointment Enquiry
              </NavLink>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Professional Footer */}
      <footer className="border-t border-[#1D3156] bg-[#0E1B33] text-[#E4DFD5]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Firm Overview */}
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-white">
                {FIRM_INFO.name}
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#C2A25E]">
                {FIRM_INFO.category} · Irrua, Edo State
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
                Legal representation, dispute resolution, documentation, and
                advisory services for individuals and organisations in Irrua,
                Edo State, Nigeria.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#C2A25E] hover:bg-white/5 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-[#C2A25E]" aria-hidden="true" />
                  <span className="tabular-nums">{FIRM_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={FIRM_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#8D6E32] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A68542] whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#C2A25E]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#CBD5E1] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/appointments"
                    className="text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    Appointments
                  </Link>
                </li>
              </ul>
            </div>

            {/* Office Address & Hours Note */}
            <div className="md:col-span-4">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#C2A25E]">
                Office Location
              </h2>
              <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A25E]"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-relaxed">
                    {FIRM_INFO.address}
                  </address>
                </div>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  Consultation hours and practitioner availability are confirmed
                  directly upon appointment enquiry with the firm.
                </p>
                <p>
                  <a
                    href={FIRM_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#C2A25E] underline decoration-[#C2A25E]/50 underline-offset-4 hover:text-white"
                  >
                    View location on Google Maps
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Legal Disclaimer & Copyright */}
          <div className="mt-12 border-t border-white/15 pt-8">
            <p className="text-xs leading-relaxed text-[#94A3B8]">
              <strong className="font-semibold text-[#CBD5E1]">
                Legal Notice:
              </strong>{' '}
              {FIRM_INFO.disclaimer}
            </p>
            <div className="mt-5 flex flex-col justify-between gap-2 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
              <p>
                © {new Date().getFullYear()} {FIRM_INFO.name}. All rights
                reserved.
              </p>
              <p>Akho, Irrua, Edo State, Nigeria</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

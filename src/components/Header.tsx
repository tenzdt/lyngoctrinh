import { NAV_LINKS } from '../data/constants';

type HeaderProps = {
  isScrolled: boolean;
};

export default function Header({ isScrolled }: HeaderProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(26,24,22,0.06)] py-4'
          : 'bg-transparent py-6'
      } px-4 sm:px-6 md:px-10 lg:px-14`}
    >
      <div className="relative flex items-center justify-between">
        <a
          href="#"
          className="relative z-10 font-display text-2xl font-black tracking-tighter text-ink hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
        >
          Trinh<span className="text-accent">.</span>
        </a>

        <nav
          className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 gap-8 text-sm font-semibold tracking-wide"
          aria-label="Điều hướng chính"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink/70 hover:text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

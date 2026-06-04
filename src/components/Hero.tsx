import { ArrowUpRight, Download } from 'lucide-react';
import { CV_URL, PROFILE_IMAGE } from '../data/constants';
import MarketerStrokeBackground from './MarketerStrokeBackground';

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
] as const;

/** Chiều rộng tối đa khối bên phải — dùng chung cho ảnh & CTA */
const RIGHT_RAIL =
  'w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[520px] ml-auto';

export default function Hero() {
  return (
    <section
      id="about"
      aria-label="Giới thiệu"
      className="relative overflow-hidden bg-cream pb-16 md:pb-20 lg:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 ambient-hero" aria-hidden="true" />

      <MarketerStrokeBackground />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 md:px-10 lg:px-14 pt-28 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Copy — trái */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col lg:pr-6 lg:pb-28">
            <p
              className="opacity-0 animate-fade-up text-xs font-medium uppercase tracking-[0.2em] text-ink/45 mb-5"
              style={{ animationDelay: '0.05s', animationFillMode: 'forwards' }}
            >
              HUTECH · Digital Marketing · TP.HCM
            </p>

            <h1 className="font-display font-black tracking-[-0.03em] leading-[0.92] mb-6">
              <span
                className="block opacity-0 animate-fade-up text-[clamp(2.5rem,7.5vw,4.25rem)]"
                style={{ animationDelay: '0.12s', animationFillMode: 'forwards' }}
              >
                Lý Ngọc
              </span>
              <span
                className="block opacity-0 animate-fade-up text-[clamp(2.5rem,7.5vw,4.25rem)] text-ink/90"
                style={{ animationDelay: '0.18s', animationFillMode: 'forwards' }}
              >
                Trinh
              </span>
            </h1>

            <div
              className="opacity-0 animate-fade-up w-10 h-px bg-accent mb-6"
              style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
              aria-hidden="true"
            />

            <p
              className="opacity-0 animate-fade-up text-[0.9375rem] md:text-base text-ink/65 leading-relaxed max-w-[65ch] font-medium text-pretty"
              style={{ animationDelay: '0.26s', animationFillMode: 'forwards' }}
            >
              Tôi mong muốn phát triển lâu dài trong lĩnh vực Digital Marketing, đặc biệt ở mảng{' '}
              <span className="text-ink font-semibold">Content Marketing</span> và{' '}
              <span className="text-ink font-semibold">Social Media</span>. Không ngừng học hỏi, sáng
              tạo nội dung và xây dựng hình ảnh thương hiệu trên các nền tảng số.
            </p>
          </div>

          {/* Ảnh + CTA — phải, một khối thống nhất */}
          <div className="lg:col-span-7 xl:col-span-7 lg:-mr-10 xl:-mr-14">
            <div
              className={`opacity-0 animate-fade-up flex flex-col items-end gap-6 ${RIGHT_RAIL}`}
              style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
            >
              <div className="relative w-full">
                <div
                  className="absolute -top-3 -right-0 md:-top-4 w-full h-full border border-ink/10 border-r-0 pointer-events-none"
                  aria-hidden="true"
                />

                <figure className="relative m-0">
                  <div className="relative aspect-[4/5] max-h-[380px] sm:max-h-[420px] lg:max-h-[460px] overflow-hidden bg-stone-150">
                    <img
                      src={PROFILE_IMAGE}
                      alt="Chân dung Lý Ngọc Trinh — Digital Marketer"
                      className="w-full h-full object-cover object-[center_15%] grayscale-[30%] hover:grayscale-0 transition-[filter] duration-700 ease-out"
                      loading="eager"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  <figcaption className="sr-only">Lý Ngọc Trinh</figcaption>
                </figure>
              </div>

              <div className="w-full flex flex-col items-end gap-5 pt-1 border-t border-stone-250/60">
                <div className="flex flex-wrap items-center justify-end gap-4 sm:gap-6">
                  <a href="#contact" className="hero-btn-primary">
                    Hợp tác ngay
                    <ArrowUpRight size={17} strokeWidth={2.25} aria-hidden="true" />
                  </a>
                  <a href={CV_URL} className="hero-btn-ghost">
                    Tải CV
                    <Download size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>

                <nav aria-label="Mạng xã hội">
                  <ul className="flex flex-wrap items-center justify-end gap-x-1 gap-y-1 text-sm text-ink/45">
                    {SOCIAL_LINKS.map((link, i) => (
                      <li key={link.label} className="flex items-center">
                        {i > 0 && (
                          <span className="mx-2 text-stone-250 select-none" aria-hidden="true">
                            /
                          </span>
                        )}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

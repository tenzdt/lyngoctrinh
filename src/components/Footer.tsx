export default function Footer() {
  return (
    <footer className="bg-brand-deep text-cream py-14 md:py-16 border-t border-cream/10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 md:px-10 lg:px-14 text-center">
        <a
          href="#"
          className="inline-block font-display text-3xl font-black tracking-tighter text-cream hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep rounded-sm"
        >
          Trinh<span className="text-accent">.</span>
        </a>
        <p className="mt-6 text-sm md:text-base text-cream/55 max-w-md mx-auto leading-relaxed font-medium">
          Mục tiêu trở thành nhân sự Digital Marketing có khả năng đóng góp giá trị và mang lại hiệu
          quả cho doanh nghiệp.
        </p>
        <p className="mt-10 text-xs font-medium uppercase tracking-[0.16em] text-cream/35">
          © 2024 Lý Ngọc Trinh. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

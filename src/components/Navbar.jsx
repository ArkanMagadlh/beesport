import { useState } from 'react';
import Button from './Button.jsx';

const navItems = [
  { href: '/', label: 'الرئيسية' },
  { href: '/matches', label: 'مباريات اليوم' },
  { href: '/teams', label: 'الفرق' },
  { href: '/news', label: 'الأخبار' },
  { href: '/highlights', label: 'الملخصات' },
  { href: '/admin', label: 'لوحة التحكم' },
];

const bottomItems = [
  { href: '/matches', label: 'اليوم', icon: '●' },
  { href: '/news', label: 'أخبار', icon: '▣' },
  { href: '/highlights', label: 'ملخصات', icon: '▶' },
  { href: '/teams', label: 'فرق', icon: '◆' },
  { href: '/login', label: 'حسابي', icon: '◉' },
];

export default function Navbar({ currentPath = '/' }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-pitch-700 bg-pitch-950/90 shadow-nav backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <a href="/" className="flex items-center gap-3" aria-label="العودة للرئيسية">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-lg font-black text-pitch-950 shadow-glow">B</span>
            <div>
              <p className="text-base font-black text-ink-primary">beesport</p>
              <p className="hidden text-[11px] font-semibold text-ink-tertiary sm:block">مباريات اليوم والبث المباشر</p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${isActive(currentPath, item.href) ? 'bg-brand/10 text-brand' : 'text-ink-secondary hover:bg-white/5 hover:text-ink-primary'}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button className="focus-ring h-11 w-64 rounded-2xl border border-pitch-600 bg-pitch-850 px-4 text-right text-sm text-ink-tertiary transition hover:border-pitch-500">
              ابحث عن مباراة أو فريق...
            </button>
            <Button href="/login" variant="secondary">تسجيل الدخول</Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a href="/login" className="rounded-xl border border-pitch-600 bg-pitch-850 px-3 py-2 text-xs font-bold text-ink-primary">دخول</a>
            <button
              className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-pitch-600 bg-pitch-850 text-ink-primary"
              aria-label="فتح القائمة"
              onClick={() => setOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-black/60" aria-label="إغلاق القائمة" onClick={() => setOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-[84%] max-w-sm border-l border-pitch-600 bg-pitch-800 p-5 shadow-card">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand font-black text-pitch-950">B</span>
                <div>
                  <p className="font-black">beesport</p>
                  <p className="text-xs text-ink-tertiary">واجهة مشاهدة عربية</p>
                </div>
              </div>
              <button className="text-2xl text-ink-secondary" onClick={() => setOpen(false)} aria-label="إغلاق">×</button>
            </div>

            <div className="mb-5 rounded-2xl border border-brand/20 bg-brand-soft p-4 text-sm leading-7 text-[#9FEBC4]">
              مباريات اليوم، سيرفرات المشاهدة، القنوات الناقلة، والملخصات في مكان واحد.
            </div>

            <nav className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-2xl px-4 py-3 text-sm font-bold ${isActive(currentPath, item.href) ? 'bg-brand text-pitch-950' : 'bg-pitch-900 text-ink-secondary'}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-pitch-700 bg-pitch-900/95 px-2 pb-2 pt-1 shadow-nav backdrop-blur-xl lg:hidden" aria-label="تنقل الموبايل">
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {bottomItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[11px] font-bold ${isActive(currentPath, item.href) ? 'bg-brand/10 text-brand' : 'text-ink-tertiary'}`}
            >
              <span className="text-sm">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}

function isActive(currentPath, href) {
  if (href === '/') return currentPath === '/';
  return currentPath.startsWith(href);
}

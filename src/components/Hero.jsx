import Button from './Button.jsx';

export default function Hero() {
  return (
    <section className="container-page pt-6 sm:pt-10 lg:pt-12">
      <div className="relative overflow-hidden rounded-[28px] border border-brand/20 bg-hero-glow p-5 shadow-card sm:p-8 lg:p-10">
        <div className="absolute inset-0 bg-pitch-lines bg-[length:48px_48px] opacity-30" aria-hidden="true" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-live/25 bg-live/10 px-3 py-1 text-xs font-bold text-live">
              <span className="h-2 w-2 rounded-full bg-live" />
              مباشر الآن · مباريات اليوم · ملخصات
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-[1.35] text-ink-primary sm:text-5xl lg:text-6xl">
              مشاهدة مباريات اليوم بتجربة عربية سريعة
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-ink-secondary sm:text-lg">
              جدول مباريات، نتائج مباشرة، صفحة مشاهدة واضحة، سيرفرات، قنوات ناقلة، وملخصات في تصميم داكن وموبايل أولاً.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/matches" size="lg">عرض مباريات اليوم</Button>
              <Button href="/watch/hilal-ittihad" variant="outline" size="lg">مشاهدة مباراة مباشرة</Button>
            </div>
          </div>

          <div className="surface-card bg-pitch-900/70 p-4 backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-ink-primary">مباراة مميزة</span>
              <span className="rounded-full bg-live/10 px-3 py-1 text-xs font-bold text-live">مباشر الآن</span>
            </div>
            <div className="rounded-3xl border border-pitch-600 bg-pitch-950/70 p-5 text-center">
              <p className="text-sm text-ink-tertiary">دوري روشن السعودي</p>
              <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div>
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 font-black text-brand">HIL</div>
                  <p className="mt-2 text-sm font-extrabold">الهلال</p>
                </div>
                <div>
                  <p className="text-3xl font-black">2 - 1</p>
                  <p className="mt-1 text-xs text-live">67'</p>
                </div>
                <div>
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-info/10 font-black text-info">ITT</div>
                  <p className="mt-2 text-sm font-extrabold">الاتحاد</p>
                </div>
              </div>
              <Button href="/watch/hilal-ittihad" className="mt-5 w-full">مشاهدة المباراة</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { highlights } from '../data/mockData.js';

const filters = ['الأحدث', 'الأكثر مشاهدة', 'دوري أبطال أوروبا', 'الدوري السعودي', 'الدوري المصري', 'أهداف فقط', 'مؤتمرات'];

export default function Highlights() {
  const featured = highlights[0];

  return (
    <main className="container-page py-8 sm:py-10">
      <SectionHeader
        eyebrow="الملخصات"
        title="ملخصات المباريات"
        description="شاهد الأهداف وأبرز اللقطات بعد نهاية المباريات."
      />

      <section className="surface-card overflow-hidden">
        <div className="grid lg:grid-cols-[1fr_0.9fr]">
          <div className="relative aspect-video min-h-[260px] bg-pitch-950">
            <div className="absolute inset-0 bg-gradient-to-br from-info/20 via-transparent to-brand/20" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid h-20 w-20 place-items-center rounded-full border border-brand/30 bg-brand/10 text-3xl text-brand">▶</div>
            </div>
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-sm font-bold">{featured.duration}</span>
          </div>
          <div className="p-6 sm:p-8">
            <Badge tone="info">ملخص</Badge>
            <h2 className="mt-5 text-3xl font-black leading-[1.35]">{featured.title}</h2>
            <p className="mt-3 text-sm leading-7 text-ink-secondary">
              ضع رابط الملخص أو كود التضمين داخل بيانات المباراة ليظهر الفيديو هنا.
            </p>
            <div className="mt-5 rounded-2xl border border-pitch-700 bg-pitch-900 p-4 text-sm text-ink-secondary">
              المصدر: <strong className="text-ink-primary">{featured.source}</strong>
            </div>
            <Button href={`/watch/${featured.matchId}`} className="mt-5">فتح صفحة المباراة</Button>
          </div>
        </div>
      </section>

      <div className="scrollbar-soft mt-6 flex gap-2 overflow-x-auto">
        {filters.map((filter, index) => (
          <button key={filter} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${index === 0 ? 'border-brand bg-brand/15 text-brand' : 'border-pitch-600 bg-pitch-850 text-ink-secondary'}`}>
            {filter}
          </button>
        ))}
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <article key={item.id} className="surface-card overflow-hidden transition hover:-translate-y-0.5 hover:border-brand/40">
            <div className="relative aspect-video bg-pitch-950">
              <div className="absolute inset-0 bg-gradient-to-br from-info/15 to-brand/10" />
              <div className="absolute inset-0 grid place-items-center text-3xl text-brand">▶</div>
              <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2 py-1 text-xs font-bold">{item.duration}</span>
            </div>
            <div className="p-4">
              <Badge tone="info">ملخص</Badge>
              <h3 className="mt-3 text-base font-black leading-7">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{item.competition}</p>
              <p className="mt-1 text-xs text-ink-tertiary">{item.source}</p>
              <Button href={`/watch/${item.matchId}`} variant="outline" size="sm" className="mt-4 w-full">مشاهدة التفاصيل</Button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

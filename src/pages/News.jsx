import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { newsItems } from '../data/mockData.js';

const categories = ['الكل', 'عاجل', 'انتقالات', 'إصابات', 'تصريحات', 'تحليلات', 'كرة عربية', 'كرة أوروبية'];

export default function News() {
  const featured = newsItems.find((item) => item.featured) || newsItems[0];

  return (
    <main className="container-page py-8 sm:py-10">
      <SectionHeader
        eyebrow="الأخبار"
        title="آخر أخبار كرة القدم"
        description="أخبار رياضية نظيفة، مصنفة، ومرتبطة بالمباريات والفرق."
      />

      <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
        <article className="surface-card overflow-hidden">
          <div className="relative min-h-[260px] bg-hero-glow p-6 sm:p-8">
            <div className="absolute inset-0 bg-pitch-lines bg-[length:44px_44px] opacity-20" />
            <div className="relative flex h-full flex-col justify-end">
              <Badge tone="success">خبر رئيسي</Badge>
              <h2 className="mt-5 max-w-2xl text-3xl font-black leading-[1.35] sm:text-4xl">{featured.title}</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-ink-secondary">{featured.excerpt}</p>
              <Button href="/news" className="mt-5 w-fit">قراءة الخبر</Button>
            </div>
          </div>
        </article>

        <div className="surface-card p-5">
          <h2 className="font-black">التصنيفات</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <button key={category} className={`rounded-full border px-4 py-2 text-sm font-bold ${index === 0 ? 'border-brand bg-brand/15 text-brand' : 'border-pitch-600 bg-pitch-850 text-ink-secondary'}`}>
                {category}
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-brand/20 bg-brand-soft p-4 text-sm leading-7 text-[#9FEBC4]">
            يتم ربط الخبر بالمباراة أو الفريق عند الحاجة لتسهيل الوصول للتفاصيل.
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-black">أحدث الأخبار</h2>
          <span className="text-sm text-ink-tertiary">يتم التحديث باستمرار</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <article key={item.id} className="surface-card overflow-hidden transition hover:-translate-y-0.5 hover:border-brand/40">
              <div className="h-36 bg-gradient-to-br from-brand/15 to-info/10 p-4">
                <Badge tone={item.featured ? 'success' : 'neutral'}>{item.category}</Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3 text-xs text-ink-tertiary">
                  <span>{item.time}</span>
                  <span>{item.related}</span>
                </div>
                <h3 className="mt-3 text-lg font-black leading-8">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-secondary">{item.excerpt}</p>
                <Button href="/news" variant="ghost" className="mt-4 px-0">قراءة المزيد</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

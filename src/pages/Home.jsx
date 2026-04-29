import Hero from '../components/Hero.jsx';
import TodayMatches from '../components/TodayMatches.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Button from '../components/Button.jsx';
import Badge from '../components/Badge.jsx';
import TeamLogo from '../components/TeamLogo.jsx';
import { highlights, newsItems, teams } from '../data/mockData.js';

export default function Home() {
  return (
    <>
      <Hero />
      <TodayMatches limit={4} />
      <LeaguesStrip />
      <HighlightsPreview />
      <NewsPreview />
      <WatchFocusSection />
    </>
  );
}

function LeaguesStrip() {
  const leagues = ['دوري أبطال أوروبا', 'الدوري الإنجليزي', 'الدوري الإسباني', 'دوري روشن', 'الدوري المصري', 'الدوري الإيطالي'];
  return (
    <section className="container-page py-6">
      <div className="surface-soft p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-extrabold">البطولات السريعة</h2>
          <a className="text-xs font-bold text-brand" href="/matches">عرض الكل</a>
        </div>
        <div className="scrollbar-soft flex gap-2 overflow-x-auto pb-1">
          {leagues.map((league) => (
            <a key={league} href="/matches" className="shrink-0 rounded-full border border-pitch-500 bg-pitch-800 px-4 py-2 text-sm font-bold text-ink-secondary transition hover:border-brand/50 hover:text-brand">
              {league}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightsPreview() {
  return (
    <section className="container-page py-8">
      <SectionHeader title="ملخصات المباريات" description="الأهداف وأبرز اللقطات بعد نهاية المباراة." actionLabel="كل الملخصات" actionHref="/highlights" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <article key={item.id} className="surface-card overflow-hidden">
            <div className="relative aspect-video bg-pitch-950">
              <div className="absolute inset-0 bg-gradient-to-br from-info/15 to-brand/10" />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2 py-1 text-xs font-bold">{item.duration}</span>
              <div className="absolute inset-0 grid place-items-center text-3xl text-brand">▶</div>
            </div>
            <div className="p-4">
              <Badge tone="info">ملخص</Badge>
              <h3 className="mt-3 line-clamp-2 text-base font-black leading-7">{item.title}</h3>
              <p className="mt-2 text-xs text-ink-tertiary">{item.source}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function NewsPreview() {
  return (
    <section className="container-page py-8">
      <SectionHeader title="آخر الأخبار" description="أخبار رياضية منظمة ومرتبطة بالمباريات والفرق." actionLabel="كل الأخبار" actionHref="/news" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {newsItems.map((item) => (
          <article key={item.id} className="surface-card overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-brand/15 to-info/10 p-4">
              <Badge tone={item.featured ? 'success' : 'neutral'}>{item.category}</Badge>
            </div>
            <div className="p-4">
              <p className="text-xs text-ink-tertiary">{item.time}</p>
              <h3 className="mt-2 line-clamp-2 text-base font-black leading-7">{item.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-7 text-ink-secondary">{item.excerpt}</p>
              <Button href="/news" variant="ghost" size="sm" className="mt-3 px-0">قراءة الخبر</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WatchFocusSection() {
  return (
    <section className="container-page py-8 sm:py-12">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="surface-card p-5 sm:p-7">
          <SectionHeader eyebrow="صفحة المشاهدة" title="واجهة تركّز على البث والنتيجة" description="الصفحة تعرض الفيديو أولاً، ثم النتيجة، القناة، السيرفرات، التشكيلة، والإحصائيات." />
          <Button href="/watch/hilal-ittihad" className="mt-5">جرّب صفحة المشاهدة</Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {teams.slice(0, 4).map((team) => (
            <div key={team.id} className="surface-soft flex items-center gap-3 p-4">
              <TeamLogo code={team.code} />
              <div>
                <h3 className="font-black">{team.name}</h3>
                <p className="text-sm text-ink-tertiary">{team.league} · {team.upcoming} مباريات قادمة</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

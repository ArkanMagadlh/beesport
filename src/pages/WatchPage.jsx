import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import MatchCard from '../components/MatchCard.jsx';
import TeamLogo from '../components/TeamLogo.jsx';
import WatchPlayerPanel from '../components/WatchPlayerPanel.jsx';
import { matches, newsItems } from '../data/mockData.js';

const tabs = [
  { key: 'details', label: 'التفاصيل' },
  { key: 'lineups', label: 'التشكيلة' },
  { key: 'stats', label: 'الإحصائيات' },
  { key: 'news', label: 'الأخبار' },
  { key: 'highlights', label: 'الملخصات' },
];

export default function WatchPage({ matchId }) {
  const match = useMemo(() => matches.find((item) => item.id === matchId) || matches[0], [matchId]);
  const [activeTab, setActiveTab] = useState('details');
  const relatedMatches = matches.filter((item) => item.id !== match.id).slice(0, 3);

  return (
    <main className="container-page py-5 sm:py-8">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <MatchHeader match={match} />
          <WatchPlayerPanel match={match} />

          <section id="match-details" className="surface-card overflow-hidden">
            <div className="scrollbar-soft flex gap-2 overflow-x-auto border-b border-pitch-700 p-3">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${activeTab === tab.key ? 'bg-brand text-pitch-950' : 'bg-pitch-900 text-ink-secondary hover:text-ink-primary'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="p-5 sm:p-6">
              <TabContent activeTab={activeTab} match={match} />
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="surface-card p-5">
            <h2 className="font-black">مباريات أخرى اليوم</h2>
            <div className="mt-4 grid gap-3">
              {relatedMatches.map((item) => (
                <MatchCard key={item.id} match={item} compact />
              ))}
            </div>
          </div>

          <div className="surface-card p-5">
            <h2 className="font-black">أخبار مرتبطة</h2>
            <div className="mt-4 grid gap-3">
              {newsItems.slice(0, 3).map((item) => (
                <a key={item.id} href="/news" className="rounded-2xl border border-pitch-700 bg-pitch-900 p-3 transition hover:border-brand/40">
                  <Badge tone="neutral">{item.category}</Badge>
                  <h3 className="mt-2 text-sm font-black leading-6">{item.title}</h3>
                  <p className="mt-1 text-xs text-ink-tertiary">{item.time}</p>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function MatchHeader({ match }) {
  return (
    <section className="relative overflow-hidden rounded-[28px] border border-brand/20 bg-hero-glow p-4 shadow-card sm:p-6">
      <div className="absolute inset-0 bg-pitch-lines bg-[length:44px_44px] opacity-20" />
      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-brand">{match.competition} · {match.stage}</p>
            <h1 className="mt-1 text-2xl font-black leading-9 sm:text-4xl">
              {match.homeTeam.name} × {match.awayTeam.name}
            </h1>
          </div>
          <div className="flex gap-2">
            <Badge tone={match.status === 'live' ? 'danger' : match.status === 'finished' ? 'success' : 'neutral'} dot={match.status === 'live'}>
              {match.statusLabel}{match.minute ? ` · ${match.minute}'` : ''}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-pitch-600 bg-pitch-950/60 p-4 text-center sm:p-5">
          <div className="grid justify-items-center gap-2">
            <TeamLogo code={match.homeTeam.code} size="lg" />
            <div>
              <h2 className="font-black sm:text-lg">{match.homeTeam.name}</h2>
              <p className="text-xs text-ink-tertiary">{match.homeTeam.country}</p>
            </div>
          </div>
          <div className="min-w-[88px]">
            <p className="text-3xl font-black sm:text-5xl">{match.score || match.time}</p>
            <p className="mt-2 text-xs font-bold text-ink-tertiary">{match.score ? 'النتيجة' : match.date}</p>
          </div>
          <div className="grid justify-items-center gap-2">
            <TeamLogo code={match.awayTeam.code} size="lg" />
            <div>
              <h2 className="font-black sm:text-lg">{match.awayTeam.name}</h2>
              <p className="text-xs text-ink-tertiary">{match.awayTeam.country}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 text-sm text-ink-secondary sm:grid-cols-3">
          <InfoPill label="القناة" value={match.sourceName} />
          <InfoPill label="الموعد" value={`${match.date} · ${match.time}`} />
          <InfoPill label="الملعب" value={match.stadium} />
        </div>
      </div>
    </section>
  );
}

function InfoPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-pitch-600 bg-pitch-900/70 p-3">
      <p className="text-xs text-ink-tertiary">{label}</p>
      <p className="mt-1 font-bold text-ink-primary">{value}</p>
    </div>
  );
}

function TabContent({ activeTab, match }) {
  if (activeTab === 'lineups') return <Lineups match={match} />;
  if (activeTab === 'stats') return <Stats />;
  if (activeTab === 'news') return <RelatedNews />;
  if (activeTab === 'highlights') return <HighlightsTab match={match} />;
  return <Details match={match} />;
}

function Details({ match }) {
  const rows = [
    ['البطولة', match.competition],
    ['الجولة', match.stage],
    ['التاريخ', match.date],
    ['التوقيت', match.time],
    ['الملعب', match.stadium],
    ['القناة', match.sourceName],
    ['الحالة', match.statusLabel],
  ];
  return (
    <div>
      <h2 className="mb-4 text-xl font-black">تفاصيل المباراة</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-pitch-700 bg-pitch-900 p-4">
            <p className="text-xs text-ink-tertiary">{label}</p>
            <p className="mt-1 font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Lineups({ match }) {
  return (
    <div>
      <h2 className="text-xl font-black">التشكيلة المتوقعة</h2>
      <p className="mt-2 text-sm leading-7 text-ink-secondary">سيتم تحديث التشكيلة قبل بداية المباراة عند توفرها.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {[match.homeTeam, match.awayTeam].map((team) => (
          <div key={team.name} className="rounded-2xl border border-pitch-700 bg-pitch-900 p-4">
            <div className="mb-4 flex items-center gap-3">
              <TeamLogo code={team.code} size="sm" />
              <h3 className="font-black">{team.name}</h3>
            </div>
            <div className="grid gap-2 text-sm text-ink-secondary">
              {['حارس المرمى', 'الدفاع', 'الوسط', 'الهجوم', 'المدرب'].map((row) => (
                <div key={row} className="flex justify-between rounded-xl bg-pitch-850 px-3 py-2">
                  <span>{row}</span>
                  <span className="text-ink-tertiary">يُعلن لاحقاً</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  const stats = [
    ['الاستحواذ', 52, 48],
    ['التسديدات', 11, 8],
    ['على المرمى', 5, 3],
    ['الركنيات', 6, 4],
    ['الأخطاء', 9, 12],
  ];
  return (
    <div>
      <h2 className="text-xl font-black">إحصائيات المباراة</h2>
      <div className="mt-5 grid gap-4">
        {stats.map(([label, home, away]) => (
          <div key={label} className="rounded-2xl border border-pitch-700 bg-pitch-900 p-4">
            <div className="mb-3 flex items-center justify-between text-sm font-bold">
              <span>{home}</span>
              <span className="text-ink-secondary">{label}</span>
              <span>{away}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-2 rounded-full bg-pitch-700"><div className="h-2 rounded-full bg-brand" style={{ width: `${home}%` }} /></div>
              <div className="h-2 rounded-full bg-pitch-700"><div className="mr-auto h-2 rounded-full bg-info" style={{ width: `${away}%` }} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RelatedNews() {
  return (
    <div>
      <h2 className="text-xl font-black">أخبار مرتبطة</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {newsItems.map((item) => (
          <a key={item.id} href="/news" className="rounded-2xl border border-pitch-700 bg-pitch-900 p-4 transition hover:border-brand/40">
            <Badge tone="neutral">{item.category}</Badge>
            <h3 className="mt-3 font-black leading-7">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink-secondary">{item.excerpt}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

function HighlightsTab({ match }) {
  return (
    <div className="rounded-2xl border border-info/20 bg-[#152235]/50 p-5">
      <Badge tone="info">ملخص المباراة</Badge>
      <h2 className="mt-4 text-xl font-black">{match.status === 'finished' ? 'الملخص متاح' : 'سيتم عرض الملخص بعد المباراة'}</h2>
      <p className="mt-2 text-sm leading-7 text-ink-secondary">
        يمكنك إضافة رابط الملخص من بيانات المباراة ليظهر هنا مباشرة.
      </p>
      <Button href={match.sourceUrl || '#'} className="mt-5" disabled={!match.sourceUrl}>
        مشاهدة الملخص
      </Button>
    </div>
  );
}

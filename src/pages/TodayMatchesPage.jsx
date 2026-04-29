import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import MatchCard from '../components/MatchCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { matches } from '../data/mockData.js';

const filters = [
  { key: 'all', label: 'الكل' },
  { key: 'live', label: 'مباشر الآن' },
  { key: 'upcoming', label: 'لم تبدأ' },
  { key: 'finished', label: 'انتهت' },
  { key: 'official_highlights', label: 'ملخصات متاحة' },
];

const dates = [
  { label: 'الأمس', count: 21 },
  { label: 'اليوم', count: 18, active: true },
  { label: 'غداً', count: 12 },
  { label: 'الجمعة', count: 16 },
  { label: 'السبت', count: 28 },
  { label: 'الأحد', count: 19 },
];

export default function TodayMatchesPage() {
  const [active, setActive] = useState('all');
  const filteredMatches = active === 'all'
    ? matches
    : matches.filter((match) => match.status === active || match.sourceType === active);

  const grouped = useMemo(() => {
    return filteredMatches.reduce((acc, match) => {
      acc[match.competition] ||= [];
      acc[match.competition].push(match);
      return acc;
    }, {});
  }, [filteredMatches]);

  return (
    <main className="container-page py-8 sm:py-10">
      <SectionHeader
        eyebrow="جدول المباريات"
        title="مباريات اليوم"
        description="كل المباريات مع النتيجة، التوقيت، القناة، وزر مشاهدة واضح."
      />

      <div className="sticky top-16 z-30 -mx-4 border-y border-pitch-700 bg-pitch-950/90 px-4 py-3 backdrop-blur-xl sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:rounded-2xl lg:border lg:bg-pitch-900/70 lg:p-4">
        <div className="scrollbar-soft flex gap-2 overflow-x-auto pb-2">
          {dates.map((date) => (
            <button
              key={date.label}
              className={`shrink-0 rounded-2xl border px-4 py-3 text-right text-sm font-bold transition ${date.active ? 'border-brand bg-brand text-pitch-950' : 'border-pitch-600 bg-pitch-800 text-ink-secondary'}`}
            >
              <span className="block">{date.label}</span>
              <span className="text-xs opacity-80">{date.count} مباراة</span>
            </button>
          ))}
        </div>

        <div className="scrollbar-soft mt-2 flex gap-2 overflow-x-auto">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActive(filter.key)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${active === filter.key ? 'border-brand bg-brand/15 text-brand' : 'border-pitch-600 bg-pitch-850 text-ink-secondary hover:text-ink-primary'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-7">
        {Object.entries(grouped).map(([competition, group]) => (
          <section key={competition}>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black">{competition}</h2>
                <p className="text-xs text-ink-tertiary">{group.length} مباريات · توقيتك المحلي</p>
              </div>
              <Badge tone="neutral">قائمة المباريات</Badge>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {group.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        ))}

        {filteredMatches.length === 0 && (
          <div className="surface-card p-8 text-center">
            <h3 className="text-xl font-black">لا توجد مباريات لهذا الفلتر</h3>
            <p className="mt-2 text-sm text-ink-secondary">جرّب فلتر آخر أو عد إلى كل المباريات.</p>
          </div>
        )}
      </div>
    </main>
  );
}

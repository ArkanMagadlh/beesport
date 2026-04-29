import { useState } from 'react';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import TeamLogo from '../components/TeamLogo.jsx';
import { teams } from '../data/mockData.js';

const filters = ['الكل', 'فرق عربية', 'فرق أوروبية', 'الدوري الإنجليزي', 'الدوري الإسباني', 'دوري روشن', 'الدوري المصري'];

export default function Teams() {
  const [query, setQuery] = useState('');
  const filteredTeams = teams.filter((team) => team.name.includes(query) || team.league.includes(query) || team.country.includes(query));

  return (
    <main className="container-page py-8 sm:py-10">
      <SectionHeader
        eyebrow="الفرق"
        title="تابع فرقك المفضلة"
        description="اكتشف الفرق، مبارياتها القادمة، أخبارها، وملخصاتها في مكان واحد."
      />

      <div className="surface-card p-4 sm:p-5">
        <label className="mb-2 block text-sm font-bold text-ink-primary" htmlFor="team-search">البحث عن فريق</label>
        <input
          id="team-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ابحث عن فريق، بطولة، أو دولة..."
          className="focus-ring h-12 w-full rounded-2xl border border-pitch-600 bg-pitch-850 px-4 text-sm text-ink-primary placeholder:text-ink-tertiary"
        />
        <div className="scrollbar-soft mt-4 flex gap-2 overflow-x-auto">
          {filters.map((filter, index) => (
            <button key={filter} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${index === 0 ? 'border-brand bg-brand/15 text-brand' : 'border-pitch-600 bg-pitch-850 text-ink-secondary'}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-black">فرق شائعة</h2>
          <span className="text-sm text-ink-tertiary">{filteredTeams.length} فريق</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTeams.map((team) => (
            <article key={team.id} className="surface-card p-5 transition hover:-translate-y-0.5 hover:border-brand/40">
              <div className="flex items-start justify-between gap-3">
                <TeamLogo code={team.code} size="lg" />
                <button className="grid h-10 w-10 place-items-center rounded-xl border border-pitch-600 bg-pitch-850 text-ink-tertiary transition hover:text-brand" aria-label="إضافة للمفضلة">
                  ☆
                </button>
              </div>
              <h3 className="mt-5 text-xl font-black">{team.name}</h3>
              <p className="mt-1 text-sm text-ink-secondary">{team.country} · {team.league}</p>
              <div className="mt-4 rounded-2xl border border-pitch-700 bg-pitch-900 p-3 text-sm text-ink-secondary">
                <span className="font-bold text-ink-primary">{team.upcoming}</span> مباريات قادمة
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button href="/matches" size="sm">المباريات</Button>
                <Button href="/news" variant="outline" size="sm">الأخبار</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

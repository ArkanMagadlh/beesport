import MatchCard from './MatchCard.jsx';
import SectionHeader from './SectionHeader.jsx';
import { matches } from '../data/mockData.js';

export default function TodayMatches({ limit, showHeader = true }) {
  const list = typeof limit === 'number' ? matches.slice(0, limit) : matches;

  return (
    <section className="container-page py-8 sm:py-10">
      {showHeader && (
        <SectionHeader
          eyebrow="مباريات اليوم"
          title="أبرز المباريات"
          description="كل مباراة تعرض الفريقين، النتيجة أو التوقيت، القناة، وزر مشاهدة واضح."
          actionLabel="عرض كل المباريات"
          actionHref="/matches"
        />
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </section>
  );
}

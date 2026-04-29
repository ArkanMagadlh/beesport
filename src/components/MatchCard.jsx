import Badge from './Badge.jsx';
import Button from './Button.jsx';
import TeamLogo from './TeamLogo.jsx';

const statusTone = {
  live: 'danger',
  upcoming: 'neutral',
  finished: 'success',
};

function actionFor(match) {
  if (match.status === 'finished') return { label: 'مشاهدة الملخص', href: `/watch/${match.id}` };
  return { label: 'مشاهدة المباراة', href: `/watch/${match.id}` };
}

export default function MatchCard({ match, compact = false }) {
  const action = actionFor(match);
  const isLive = match.status === 'live';

  return (
    <article className="group surface-card relative overflow-hidden p-4 transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-glow sm:p-5">
      <div className={`absolute inset-x-0 top-0 h-1 ${isLive ? 'bg-live' : 'bg-brand/70'}`} />

      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-brand">{match.competition}</p>
          <p className="mt-1 text-xs text-ink-tertiary">{match.stage}</p>
        </div>
        <Badge tone={statusTone[match.status]} dot={isLive}>
          {match.statusLabel}{isLive && match.minute ? ` · ${match.minute}'` : ''}
        </Badge>
      </header>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <TeamLogo code={match.homeTeam.code} size={compact ? 'sm' : 'md'} />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-ink-primary sm:text-base">{match.homeTeam.name}</h3>
            {!compact && <p className="text-xs text-ink-tertiary">{match.homeTeam.country}</p>}
          </div>
        </div>

        <div className="min-w-[76px] rounded-2xl border border-pitch-600 bg-pitch-900 px-3 py-2 text-center">
          <p className="text-lg font-black text-ink-primary">{match.score || match.time}</p>
          <p className="mt-0.5 text-[11px] font-semibold text-ink-tertiary">{match.score ? 'النتيجة' : 'التوقيت'}</p>
        </div>

        <div className="flex min-w-0 flex-row-reverse items-center gap-3 text-left rtl:text-right">
          <TeamLogo code={match.awayTeam.code} size={compact ? 'sm' : 'md'} />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-ink-primary sm:text-base">{match.awayTeam.name}</h3>
            {!compact && <p className="text-xs text-ink-tertiary">{match.awayTeam.country}</p>}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-4 grid gap-2 rounded-2xl border border-pitch-700 bg-pitch-900/60 p-3 text-xs text-ink-secondary sm:grid-cols-3">
          <span>القناة: <strong className="text-ink-primary">{match.sourceName}</strong></span>
          <span>الملعب: <strong className="text-ink-primary">{match.stadium}</strong></span>
          <span>التاريخ: <strong className="text-ink-primary">{match.date}</strong></span>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-6 text-ink-tertiary">
          {isLive ? 'تابع المباراة الآن' : match.status === 'finished' ? 'الملخص متاح بعد نهاية المباراة' : 'سيبدأ البث عند وقت المباراة'}
        </p>
        <div className="flex shrink-0 gap-2">
          <Button href={action.href} size="sm">
            {action.label}
          </Button>
          <Button href={`/watch/${match.id}`} variant="ghost" size="sm">
            التفاصيل
          </Button>
        </div>
      </div>
    </article>
  );
}

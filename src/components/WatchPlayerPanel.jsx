import { useEffect, useMemo, useRef, useState } from 'react';
import Badge from './Badge.jsx';
import Button from './Button.jsx';

function hasRealUrl(url) {
  return Boolean(url && !url.startsWith('#'));
}

function typeLabel(type) {
  if (type === 'hls') return 'HLS';
  if (type === 'mp4') return 'MP4';
  if (type === 'iframe') return 'مشغل';
  if (type === 'external') return 'رابط';
  return 'مصدر';
}

export default function WatchPlayerPanel({ match }) {
  const sources = match.watchSources?.length
    ? match.watchSources
    : [{ id: 'default', label: 'سيرفر 1', type: 'hls', url: match.sourceUrl || '', quality: 'HD' }];

  const [activeId, setActiveId] = useState(sources[0]?.id);
  const activeSource = useMemo(
    () => sources.find((source) => source.id === activeId) || sources[0],
    [activeId, sources],
  );

  return (
    <section className="surface-card overflow-hidden">
      <header className="border-b border-pitch-700 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge tone={match.status === 'live' ? 'danger' : 'success'} dot={match.status === 'live'}>
                {match.status === 'finished' ? 'ملخص المباراة' : 'مشاهدة المباراة'}
              </Badge>
              {match.status === 'live' && <Badge tone="danger">مباشر الآن</Badge>}
              {activeSource?.quality && <Badge tone="neutral">{activeSource.quality}</Badge>}
            </div>
            <h2 className="text-xl font-black sm:text-2xl">مشاهدة {match.homeTeam.name} × {match.awayTeam.name}</h2>
            <p className="mt-1 text-sm text-ink-secondary">
              {match.sourceName || 'سيرفر المشاهدة'} · {match.competition}
            </p>
          </div>
          <Button href="#match-details" variant="outline" size="sm">تفاصيل المباراة</Button>
        </div>

        <div className="scrollbar-soft mt-4 flex gap-2 overflow-x-auto pb-1">
          {sources.map((source) => (
            <button
              key={source.id}
              onClick={() => setActiveId(source.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
                source.id === activeSource.id
                  ? 'border-brand bg-brand text-pitch-950'
                  : 'border-pitch-600 bg-pitch-900 text-ink-secondary hover:border-brand/50 hover:text-ink-primary'
              }`}
            >
              {source.label}
              {source.quality ? <span className="me-2 text-xs opacity-80">{source.quality}</span> : null}
            </button>
          ))}
        </div>
      </header>

      <PlayerSurface source={activeSource} match={match} />

      <footer className="grid gap-3 border-t border-pitch-700 p-4 text-sm text-ink-secondary md:grid-cols-[1fr_auto] md:items-center sm:p-5">
        <div>
          <p className="font-bold text-ink-primary">{activeSource?.label || 'سيرفر المشاهدة'} · {typeLabel(activeSource?.type)}</p>
          <p className="mt-1 text-xs leading-6 text-ink-tertiary">
            {hasRealUrl(activeSource?.url)
              ? 'المصدر جاهز للتشغيل. لو لم يعمل، تأكد من أن الرابط يدعم التشغيل داخل المتصفح.'
              : activeSource?.helper || match.note || 'لم يتم إضافة رابط المشاهدة بعد.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeSource?.type === 'external' && hasRealUrl(activeSource.url) ? (
            <Button href={activeSource.url} target="_blank" rel="noreferrer" size="sm">فتح القناة</Button>
          ) : null}
          <Button href="/matches" variant="ghost" size="sm">العودة للمباريات</Button>
        </div>
      </footer>
    </section>
  );
}

function PlayerSurface({ source, match }) {
  if (!source || !hasRealUrl(source.url)) {
    return <EmptyPlayer source={source} match={match} />;
  }

  if (source.type === 'external') {
    return (
      <div className="grid min-h-[340px] place-items-center bg-pitch-950 p-5 text-center">
        <div className="max-w-lg">
          <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-3xl border border-brand/30 bg-brand/10 text-4xl text-brand">↗</div>
          <h3 className="text-2xl font-black">المشاهدة عبر القناة الناقلة</h3>
          <p className="mt-3 text-sm leading-7 text-ink-secondary">اضغط على الزر للانتقال إلى صفحة المشاهدة.</p>
          <Button href={source.url} target="_blank" rel="noreferrer" size="lg" className="mt-5">
            مشاهدة عبر القناة
          </Button>
        </div>
      </div>
    );
  }

  if (source.type === 'iframe') {
    return (
      <div className="relative aspect-video bg-pitch-950">
        <iframe
          src={source.url}
          title={`مشغل ${match.homeTeam.name} ضد ${match.awayTeam.name}`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video bg-black">
      <HtmlVideoPlayer source={source} />
    </div>
  );
}

function HtmlVideoPlayer({ source }) {
  const videoRef = useRef(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let hls;

    async function setup() {
      setError('');
      const video = videoRef.current;
      if (!video || !source?.url) return;

      if (source.type === 'hls' || source.url.includes('.m3u8')) {
        if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = source.url;
          return;
        }

        try {
          const HlsModule = await import('hls.js');
          const Hls = HlsModule.default;
          if (Hls.isSupported()) {
            hls = new Hls({
              enableWorker: true,
              lowLatencyMode: true,
            });
            hls.loadSource(source.url);
            hls.attachMedia(video);
            hls.on(Hls.Events.ERROR, (_, data) => {
              if (data?.fatal) {
                setError('تعذر تشغيل البث. تأكد من الرابط أو إعدادات CORS على السيرفر.');
              }
            });
          } else {
            setError('المتصفح لا يدعم تشغيل هذا النوع من البث.');
          }
        } catch {
          setError('لم يتم تحميل مشغل HLS. شغّل npm install بعد التحديث.');
        }
      } else {
        video.src = source.url;
      }
    }

    setup();

    return () => {
      if (hls) hls.destroy();
    };
  }, [source]);

  return (
    <>
      <video
        ref={videoRef}
        className="h-full w-full bg-black"
        controls
        playsInline
        preload="metadata"
        poster=""
      />
      {error ? (
        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-live/30 bg-live/10 p-3 text-sm text-ink-primary">
          {error}
        </div>
      ) : null}
    </>
  );
}

function EmptyPlayer({ source, match }) {
  return (
    <div className="relative aspect-video overflow-hidden bg-pitch-950">
      <div className="absolute inset-0 bg-pitch-lines bg-[length:42px_42px] opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-info/10" />
      <div className="absolute inset-0 grid place-items-center p-5 text-center">
        <div className="max-w-xl">
          <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full border border-brand/30 bg-brand/10 text-3xl text-brand">▶</div>
          <h3 className="text-2xl font-black">اضغط لتشغيل البث</h3>
          <p className="mt-3 text-sm leading-7 text-ink-secondary">
            {match.status === 'finished'
              ? 'ضع رابط ملخص المباراة في بيانات المباراة ليظهر هنا.'
              : 'ضع رابط المشاهدة داخل بيانات المباراة. يدعم المشغل روابط m3u8 و MP4 و iframe.'}
          </p>
          <div className="mt-5 inline-flex rounded-full border border-pitch-600 bg-pitch-900 px-4 py-2 text-xs font-bold text-ink-tertiary">
            {source?.label || 'سيرفر 1'} · {source?.helper || 'لم يتم إضافة الرابط بعد'}
          </div>
        </div>
      </div>
    </div>
  );
}

import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import { adminStats, matches, SOURCE_TYPES } from '../data/mockData.js';

const sidebarItems = ['نظرة عامة', 'المباريات', 'الفرق', 'الأخبار', 'الملخصات', 'مصادر المشاهدة', 'المستخدمون', 'سجل المراجعة', 'الإعدادات'];
const quickActions = ['إضافة مباراة', 'إضافة خبر', 'إضافة ملخص', 'إضافة سيرفر'];

export default function AdminDashboard() {
  return (
    <main className="container-page py-6 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <AdminSidebar />
        <section className="min-w-0 space-y-6">
          <TopBar />
          <StatsGrid />
          <QuickActions />
          <TodayAdminTable />
          <SourceReview />
          <ActivityLog />
        </section>
      </div>
    </main>
  );
}

function AdminSidebar() {
  return (
    <aside className="hidden rounded-[28px] border border-pitch-600 bg-pitch-850 p-4 shadow-card lg:block lg:sticky lg:top-24 lg:self-start">
      <div className="mb-6 flex items-center gap-3 p-2">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand font-black text-pitch-950">ك</span>
        <div>
          <p className="font-black">لوحة التحكم</p>
          <p className="text-xs text-ink-tertiary">إدارة المباريات والمصادر</p>
        </div>
      </div>
      <nav className="grid gap-2">
        {sidebarItems.map((item, index) => (
          <a key={item} href="#" className={`rounded-2xl px-4 py-3 text-sm font-bold transition ${index === 0 ? 'bg-brand text-pitch-950' : 'text-ink-secondary hover:bg-white/5 hover:text-ink-primary'}`}>
            {item}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="surface-card p-4 sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-ink-tertiary">الرئيسية / نظرة عامة</p>
          <h1 className="mt-1 text-2xl font-black sm:text-3xl">لوحة التحكم</h1>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input placeholder="بحث داخل الإدارة..." className="focus-ring h-11 rounded-2xl border border-pitch-600 bg-pitch-850 px-4 text-sm text-ink-primary placeholder:text-ink-tertiary" />
          <Button variant="secondary">المشرف</Button>
        </div>
      </div>
    </header>
  );
}

function StatsGrid() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {adminStats.map((stat) => (
        <article key={stat.label} className="surface-card p-5">
          <p className="text-sm font-bold text-ink-secondary">{stat.label}</p>
          <p className="mt-3 text-4xl font-black text-ink-primary">{stat.value}</p>
          <p className="mt-2 text-xs text-brand">{stat.helper}</p>
        </article>
      ))}
    </section>
  );
}

function QuickActions() {
  return (
    <section className="surface-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-black">إجراءات سريعة</h2>
        <Badge tone="success">Admin</Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action, index) => (
          <Button key={action} variant={index === 0 ? 'primary' : 'secondary'} size="lg" className="w-full">
            {action}
          </Button>
        ))}
      </div>
    </section>
  );
}

function TodayAdminTable() {
  return (
    <section className="surface-card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-pitch-700 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black">إدارة مباريات اليوم</h2>
          <p className="mt-1 text-sm text-ink-tertiary">أضف القناة، السيرفر، الملخص، وحالة المباراة من مكان واحد.</p>
        </div>
        <Button size="sm">إضافة مباراة</Button>
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[920px] text-right text-sm">
          <thead className="bg-pitch-900 text-xs text-ink-tertiary">
            <tr>
              {['المباراة', 'البطولة', 'الموعد', 'الحالة', 'القناة', 'نوع العرض', 'النشر', 'الإجراءات'].map((head) => (
                <th key={head} className="px-5 py-4 font-bold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-pitch-700">
            {matches.slice(0, 6).map((match) => (
              <tr key={match.id} className="transition hover:bg-pitch-900/70">
                <td className="px-5 py-4 font-bold">{match.homeTeam.name} × {match.awayTeam.name}</td>
                <td className="px-5 py-4 text-ink-secondary">{match.competition}</td>
                <td className="px-5 py-4 text-ink-secondary">{match.time}</td>
                <td className="px-5 py-4"><Badge tone={match.status === 'live' ? 'danger' : match.status === 'finished' ? 'success' : 'neutral'}>{match.statusLabel}</Badge></td>
                <td className="px-5 py-4 text-ink-secondary">{match.sourceName}</td>
                <td className="px-5 py-4"><Badge tone={SOURCE_TYPES[match.sourceType].tone}>{SOURCE_TYPES[match.sourceType].adminLabel}</Badge></td>
                <td className="px-5 py-4"><Badge tone="success">منشورة</Badge></td>
                <td className="px-5 py-4"><Button size="sm" variant="outline">تعديل</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {matches.slice(0, 5).map((match) => (
          <article key={match.id} className="rounded-2xl border border-pitch-700 bg-pitch-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-black">{match.homeTeam.name} × {match.awayTeam.name}</h3>
                <p className="mt-1 text-xs text-ink-tertiary">{match.competition} · {match.time}</p>
              </div>
              <Badge tone={SOURCE_TYPES[match.sourceType].tone}>{SOURCE_TYPES[match.sourceType].shortLabel}</Badge>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button size="sm" variant="outline">تعديل</Button>
              <Button size="sm" variant="secondary">معاينة</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SourceReview() {
  const reviewItems = matches.slice(0, 4);
  return (
    <section className="surface-card p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black">مراجعة مصادر المشاهدة</h2>
          <p className="mt-1 text-sm text-ink-tertiary">أضف فقط الروابط التي تملك صلاحية عرضها أو استخدامها.</p>
        </div>
        <Badge tone="warning">7 قيد المراجعة</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {reviewItems.map((match, index) => (
          <article key={match.id} className="rounded-2xl border border-pitch-700 bg-pitch-900 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <Badge tone={SOURCE_TYPES[match.sourceType].tone}>{SOURCE_TYPES[match.sourceType].adminLabel}</Badge>
              <Badge tone={index % 2 === 0 ? 'warning' : 'success'}>{index % 2 === 0 ? 'قيد المراجعة' : 'جاهز'}</Badge>
            </div>
            <h3 className="font-black">{match.sourceName}</h3>
            <p className="mt-2 text-sm leading-7 text-ink-secondary">{match.note}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm">اعتماد</Button>
              <Button size="sm" variant="outline">فتح الرابط</Button>
              <Button size="sm" variant="ghost">رفض</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ActivityLog() {
  const logs = [
    'تم تعديل مباراة ريال مدريد × مانشستر سيتي',
    'تم إضافة سيرفر مشاهدة جديد',
    'تم نشر ملخص مباراة الأهلي والزمالك',
    'تم رفض رابط غير مناسب',
  ];
  return (
    <section className="surface-card p-5">
      <h2 className="text-xl font-black">سجل النشاط</h2>
      <div className="mt-4 grid gap-3">
        {logs.map((log, index) => (
          <div key={log} className="flex items-center gap-3 rounded-2xl border border-pitch-700 bg-pitch-900 p-4 text-sm text-ink-secondary">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand/10 text-xs font-black text-brand">{index + 1}</span>
            {log}
          </div>
        ))}
      </div>
    </section>
  );
}

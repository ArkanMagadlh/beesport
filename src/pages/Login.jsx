import Button from '../components/Button.jsx';
import LegalNotice from '../components/LegalNotice.jsx';

export default function Login() {
  return (
    <main className="container-page py-8 sm:py-12">
      <div className="grid min-h-[680px] overflow-hidden rounded-[28px] border border-pitch-600 bg-pitch-800 shadow-card lg:grid-cols-[0.95fr_1.05fr]">
        <section className="p-5 sm:p-8 lg:p-10">
          <a href="/" className="mb-8 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-lg font-black text-pitch-950">B</span>
            <div>
              <p className="font-black">beesport</p>
              <p className="text-xs text-ink-tertiary">حساب مجاني بدون اشتراكات</p>
            </div>
          </a>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">تسجيل الدخول</p>
            <h1 className="mt-3 text-3xl font-black">مرحباً بعودتك</h1>
            <p className="mt-3 max-w-md text-sm leading-7 text-ink-secondary">
              سجّل الدخول لحفظ فرقك المفضلة، تنبيهات المباريات، وإشعارات الملخصات.
            </p>
          </div>

          <form className="mt-8 grid gap-4" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label className="mb-2 block text-sm font-bold" htmlFor="email">البريد الإلكتروني</label>
              <input id="email" type="email" placeholder="name@example.com" className="focus-ring h-12 w-full rounded-2xl border border-pitch-600 bg-pitch-850 px-4 text-sm text-ink-primary placeholder:text-ink-tertiary" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="block text-sm font-bold" htmlFor="password">كلمة المرور</label>
                <a href="#" className="text-xs font-bold text-brand">نسيت كلمة المرور؟</a>
              </div>
              <input id="password" type="password" placeholder="••••••••" className="focus-ring h-12 w-full rounded-2xl border border-pitch-600 bg-pitch-850 px-4 text-sm text-ink-primary placeholder:text-ink-tertiary" />
            </div>
            <Button type="submit" size="lg" className="mt-2 w-full">تسجيل الدخول</Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-tertiary">
            <span className="h-px flex-1 bg-pitch-600" />
            أو
            <span className="h-px flex-1 bg-pitch-600" />
          </div>

          <div className="grid gap-3">
            <Button variant="secondary" size="lg" className="w-full">تسجيل الدخول باستخدام Google</Button>
            <Button variant="outline" size="lg" className="w-full">تسجيل الدخول باستخدام Apple</Button>
          </div>

          <p className="mt-6 text-center text-sm text-ink-secondary">
            لا تملك حساباً؟ <a href="#" className="font-bold text-brand">إنشاء حساب جديد</a>
          </p>
        </section>

        <aside className="relative hidden bg-hero-glow p-10 lg:block">
          <div className="absolute inset-0 bg-pitch-lines bg-[length:48px_48px] opacity-25" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <h2 className="text-4xl font-black leading-[1.35]">كل ما يهمك في كرة القدم بتجربة سريعة وواضحة.</h2>
              <p className="mt-4 text-sm leading-7 text-ink-secondary">لا اشتراكات داخل الموقع. الحساب مخصص للتخصيص والتنبيهات فقط.</p>
            </div>
            <div className="space-y-3">
              {['حفظ الفرق المفضلة', 'تنبيهات قبل بداية المباريات', 'إشعار عند توفر الملخص', 'تخصيص الأخبار حسب اهتماماتك'].map((item) => (
                <div key={item} className="rounded-2xl border border-brand/20 bg-brand/10 p-4 text-sm font-bold text-[#9FEBC4]">
                  ✓ {item}
                </div>
              ))}
              <LegalNotice compact />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

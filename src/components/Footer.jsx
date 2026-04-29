export default function Footer() {
  return (
    <footer className="mt-12 border-t border-pitch-700 bg-pitch-950 pb-24 pt-10 lg:pb-10">
      <div className="container-page grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-lg font-black text-pitch-950">B</span>
            <div>
              <h3 className="text-lg font-black">beesport</h3>
              <p className="text-xs text-ink-tertiary">مباريات اليوم والبث المباشر</p>
            </div>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-7 text-ink-secondary">
            مشروع Frontend حديث مبني بـ React + Vite + Tailwind CSS، بتخطيط RTL عربي ومكوّنات قابلة لإعادة الاستخدام.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-extrabold">روابط سريعة</h4>
          <div className="grid gap-2 text-sm text-ink-secondary">
            <a href="/matches">مباريات اليوم</a>
            <a href="/teams">الفرق</a>
            <a href="/news">الأخبار</a>
            <a href="/highlights">الملخصات</a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-extrabold">المشاهدة</h4>
          <div className="grid gap-2 text-sm text-ink-secondary">
            <span>سيرفر 1</span>
            <span>سيرفر 2</span>
            <span>القناة الناقلة</span>
            <span>ملخص المباراة</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LegalNotice({ compact = false }) {
  return (
    <div
      className={`rounded-2xl border border-brand/20 bg-brand-soft/60 ${compact ? 'p-3' : 'p-4'} text-sm leading-7 text-[#9FEBC4]`}
    >
      <strong className="text-ink-primary">ملاحظة مهمة:</strong>{' '}
      أضف فقط روابط مشاهدة تملك صلاحية استخدامها أو روابط القنوات والملخصات المعتمدة.
    </div>
  );
}

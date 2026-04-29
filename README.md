# beesport - Arabic RTL Football Frontend

واجهة React + Vite + Tailwind CSS لموقع عربي RTL لمباريات اليوم وصفحة مشاهدة مركّزة على الفيديو والنتيجة.

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يظهر لك، غالباً:

```txt
http://localhost:5173/
```

## أهم الصفحات

- `/` الصفحة الرئيسية
- `/matches` مباريات اليوم
- `/watch/hilal-ittihad` صفحة مشاهدة مباراة
- `/teams` الفرق
- `/news` الأخبار
- `/highlights` الملخصات
- `/login` تسجيل الدخول
- `/admin` لوحة التحكم

## كيف تضع رابط البث؟

افتح الملف:

```txt
src/data/mockData.js
```

اختر المباراة التي تريد تعديلها، مثلاً:

```js
id: 'real-city'
```

داخلها ستجد:

```js
watchSources: [
  {
    id: 'server-1',
    label: 'سيرفر 1',
    type: 'hls',
    url: '',
    quality: 'HD',
    helper: 'ضع رابط m3u8 هنا',
  },
]
```

ضع رابط البث داخل `url`.

### مثال HLS / m3u8

```js
{
  id: 'server-1',
  label: 'سيرفر 1',
  type: 'hls',
  url: 'https://your-domain.com/live/match.m3u8',
  quality: 'HD',
}
```

### مثال MP4

```js
{
  id: 'server-2',
  label: 'سيرفر 2',
  type: 'mp4',
  url: 'https://your-domain.com/videos/match.mp4',
  quality: 'SD',
}
```

### مثال iframe

```js
{
  id: 'player',
  label: 'مشغل المباراة',
  type: 'iframe',
  url: 'https://your-player-page.com/embed/match',
  quality: 'HD',
}
```

### مثال رابط قناة

```js
{
  id: 'channel',
  label: 'القناة الناقلة',
  type: 'external',
  url: 'https://example.com/watch',
}
```

## مهم جداً بخصوص VLC

لو الرابط يعمل في VLC، هذا لا يعني دائماً أنه سيعمل في المتصفح.

لكي يعمل داخل الموقع:

1. الأفضل أن يكون الرابط `.m3u8` أو `.mp4`.
2. السيرفر يجب أن يسمح بالتشغيل من المتصفح.
3. لو الرابط `.m3u8`، المشروع يستخدم `hls.js`.
4. لو ظهر خطأ CORS، المشكلة من السيرفر الذي يقدّم البث وليس من React.

## طريقة البث الصحيحة لمحتوى تملكه

لو عندك محتوى تملكه أو عندك صلاحية عرضه:

```txt
OBS أو VLC
→ RTMP server
→ HLS output .m3u8
→ ضع رابط .m3u8 في watchSources.url
```

أمثلة سيرفرات يمكنك البحث عنها للتجارب الشخصية:

- Nginx RTMP
- MediaMTX
- Node Media Server
- Cloudflare Stream
- Mux
- Bunny Stream

استخدم فقط روابط تملك صلاحية استخدامها أو عرضها.

## المكوّنات الجديدة

- `WatchPlayerPanel.jsx`
- HLS/MP4 video support
- iframe support
- external channel button support
- server tabs: سيرفر 1، سيرفر 2، القناة الناقلة، ملخص المباراة
- watch-focused match page

## ملاحظات التصميم

- الواجهة لا تعرض المصطلحات التقنية للمستخدم.
- المستخدم يرى: مشاهدة المباراة، سيرفر 1، القناة الناقلة، ملخص المباراة.
- البيانات الداخلية ما زالت منظمة حتى تستطيع لاحقاً ربطها بلوحة تحكم حقيقية أو Backend.

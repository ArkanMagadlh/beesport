import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import TodayMatchesPage from './pages/TodayMatchesPage.jsx';
import WatchPage from './pages/WatchPage.jsx';
import Teams from './pages/Teams.jsx';
import News from './pages/News.jsx';
import Highlights from './pages/Highlights.jsx';
import Login from './pages/Login.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [path]);

  useEffect(() => {
    const handleClick = (event) => {
      const anchor = event.target.closest('a[href]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || anchor.target === '_blank') return;
      event.preventDefault();
      window.history.pushState({}, '', href);
      setPath(window.location.pathname);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const page = useMemo(() => getPage(path), [path]);

  return (
    <div dir="rtl" className="min-h-screen bg-pitch-950 font-cairo text-ink-primary">
      <Navbar currentPath={path} />
      {page}
      <Footer />
    </div>
  );
}

function getPage(path) {
  if (path.startsWith('/watch/')) {
    const matchId = path.split('/watch/')[1];
    return <WatchPage matchId={matchId} />;
  }

  switch (path) {
    case '/':
      return <Home />;
    case '/matches':
      return <TodayMatchesPage />;
    case '/teams':
      return <Teams />;
    case '/news':
      return <News />;
    case '/highlights':
      return <Highlights />;
    case '/login':
      return <Login />;
    case '/admin':
      return <AdminDashboard />;
    default:
      return (
        <main className="container-page py-20 text-center">
          <div className="surface-card mx-auto max-w-xl p-8">
            <p className="text-5xl font-black text-brand">404</p>
            <h1 className="mt-4 text-2xl font-black">الصفحة غير موجودة</h1>
            <p className="mt-2 text-sm text-ink-secondary">يمكنك الرجوع إلى مباريات اليوم أو الصفحة الرئيسية.</p>
            <a className="mt-6 inline-flex rounded-2xl bg-brand px-5 py-3 font-bold text-pitch-950" href="/">العودة للرئيسية</a>
          </div>
        </main>
      );
  }
}

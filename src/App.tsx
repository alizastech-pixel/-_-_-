import { useEffect, useState } from 'react';
import { HomePage } from './components/HomePage';
import { SugyaPage } from './components/SugyaPage';
import { SummariesPage } from './components/SummariesPage';
import { TopNav } from './components/TopNav';
import { getSugyaAnswerKeys, getSugyaById } from './data';
import { SugyaData } from './types/sugya';

const ANSWERS_STORAGE_KEY = 'sukkah-answers-v1';
const THEME_STORAGE_KEY = 'sukkah-theme';
const LAST_SUGYA_STORAGE_KEY = 'sukkah-last-sugya';
const HIDE_QUESTIONS_STORAGE_KEY = 'sukkah-hide-questions';

function parseRouteFromHash(): 'home' | 'summaries' | number {
  const hash = window.location.hash;
  if (hash === '#/summaries') {
    return 'summaries';
  }
  const match = hash.match(/^#\/sugya\/([1-6])$/);
  if (match) {
    return Number(match[1]);
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<'home' | 'summaries' | number>(() => parseRouteFromHash());

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(ANSWERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [lastSugyaId, setLastSugyaId] = useState<number | null>(() => {
    try {
      const raw = localStorage.getItem(LAST_SUGYA_STORAGE_KEY);
      const num = raw ? Number(raw) : NaN;
      return num >= 1 && num <= 6 ? num : null;
    } catch {
      return null;
    }
  });

  const [hideQuestions, setHideQuestions] = useState<boolean>(() => {
    try {
      return localStorage.getItem(HIDE_QUESTIONS_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleHideQuestions = () => {
    setHideQuestions((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(HIDE_QUESTIONS_STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleNavigate = (next: 'home' | 'summaries' | number) => {
    setRoute(next);
    if (next === 'home') {
      window.location.hash = '#/';
    } else if (next === 'summaries') {
      window.location.hash = '#/summaries';
    } else {
      window.location.hash = `#/sugya/${next}`;
      setLastSugyaId(next);
      try {
        localStorage.setItem(LAST_SUGYA_STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAnswerChange = (key: string, value: string) => {
    setAnswers((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleResetSugyaAnswers = (sugya: SugyaData) => {
    const keysToClear = new Set(getSugyaAnswerKeys(sugya));
    setAnswers((prev) => {
      const next: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!keysToClear.has(k)) {
          next[k] = v;
        }
      }
      try {
        localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const activeSugya = typeof route === 'number' ? getSugyaById(route) : undefined;

  return (
    <div dir="rtl" className="min-h-screen flex flex-col">
      <TopNav
        activeRoute={route}
        theme={theme}
        onNavigate={handleNavigate}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main className="flex-1">
        {route === 'summaries' ? (
          <SummariesPage onNavigate={handleNavigate} />
        ) : activeSugya ? (
          <SugyaPage
            key={activeSugya.id}
            sugya={activeSugya}
            answers={answers}
            hideQuestions={hideQuestions}
            onToggleHideQuestions={handleToggleHideQuestions}
            onAnswerChange={handleAnswerChange}
            onResetSugyaAnswers={handleResetSugyaAnswers}
            onNavigate={handleNavigate}
          />
        ) : (
          <HomePage
            answers={answers}
            lastSugyaId={lastSugyaId}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="no-print border-t border-[#DCE1D9] bg-[#EFF1EE] pt-5 pb-24 md:pb-5 text-center text-xs text-[#5A635A] dark:border-[#262C25] dark:bg-[#161916] dark:text-[#8E998E]">
        סוגיות בעיון – מסכת סוכה (שאלון 6281) · כל התשובות נשמרות מקומית בדפדפן
      </footer>
    </div>
  );
}

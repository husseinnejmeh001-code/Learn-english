import { Suspense, lazy, useState } from 'react';
import { Award, BookOpen, Layers, PenTool, Sparkles } from 'lucide-react';
import { AcademyProvider } from './context/AcademyContext.jsx';
import Header from './components/Header.jsx';
import ReadinessHero from './components/ReadinessHero.jsx';
import TabNav from './components/TabNav.jsx';
import Toast from './components/Toast.jsx';

const RoadmapView = lazy(() => import('./features/RoadmapView.jsx'));
const GrammarLab = lazy(() => import('./features/GrammarLab.jsx'));
const ReadingView = lazy(() => import('./features/ReadingView.jsx'));
const WritingStudio = lazy(() => import('./features/WritingStudio.jsx'));
const MockExam = lazy(() => import('./features/MockExam.jsx'));

const TABS = [
  { id: 'roadmap', label: 'Zero to Brevet Path', icon: Layers, View: RoadmapView },
  { id: 'grammar', label: 'Grammar Lab', icon: Sparkles, View: GrammarLab },
  { id: 'reading', label: 'Reading Analysis', icon: BookOpen, View: ReadingView },
  { id: 'writing', label: 'Writing Studio', icon: PenTool, View: WritingStudio },
  { id: 'exam', label: 'Mock Brevet Exam', icon: Award, View: MockExam },
];

function ViewFallback() {
  return (
    <div className="flex h-64 items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-emerald-400" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('roadmap');
  const { View } = TABS.find((t) => t.id === activeTab);

  return (
    <AcademyProvider>
      <div className="min-h-screen bg-slate-950 pb-16 font-sans text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="mx-auto mt-6 max-w-7xl space-y-8 px-4 sm:px-6">
          <ReadinessHero />
          <TabNav tabs={TABS} active={activeTab} onChange={setActiveTab} />
          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
            className="focus:outline-none"
          >
            <Suspense fallback={<ViewFallback />}>
              <View />
            </Suspense>
          </div>
        </main>
        <footer className="mx-auto mt-16 max-w-7xl px-4 text-center text-xs text-slate-500 sm:px-6">
          Brevet Grade 9 English Academy · Aligned with the Lebanese CRDP Grade 9 curriculum · Progress is saved on this
          device only.
        </footer>
        <Toast />
      </div>
    </AcademyProvider>
  );
}

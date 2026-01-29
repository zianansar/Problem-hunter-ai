import { useEffect } from 'react';
import { useSessionStore } from './features/store';
import { SearchView } from './views/SearchView';
import { ResultsView } from './views/ResultsView';
import { SolutionsView } from './views/SolutionsView';
import { WorkflowView } from './views/WorkflowView';
import { PostView } from './views/PostView';
import { ApiSelector } from './features/api-selector';
import {
  Search,
  Workflow,
  FileText,
  Settings
} from 'lucide-react';
import './App.css';

function App() {
  const { currentView, setCurrentView, initializeStore, isInitialized } = useSessionStore();

  useEffect(() => {
    initializeStore();
  }, []);

  if (!isInitialized) {
    return <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center text-slate-500">Loading Shell...</div>;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'search': return <SearchView />;
      case 'results': return <ResultsView />;
      case 'solutions': return <SolutionsView />;
      case 'workflow': return <WorkflowView />;
      case 'post': return <PostView />;
      case 'settings': return <div className="p-8 text-slate-400">Settings View (Coming Soon)</div>;
      default: return <SearchView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#1a1a1a] text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className="w-16 border-r border-slate-800 flex flex-col items-center py-6 gap-6 bg-[#1a1a1a]">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/20">
          <span className="font-bold text-sm">PH</span>
        </div>

        <nav className="flex flex-col gap-4 mt-4 w-full px-2">
          <NavIcon
            icon={Search}
            active={currentView === 'search' || currentView === 'results'}
            onClick={() => setCurrentView('search')}
            title="Discovery"
          />
          <NavIcon
            icon={Workflow}
            active={currentView === 'workflow' || currentView === 'solutions'}
            onClick={() => setCurrentView('solutions')} // Or workflow, depending on state
            title="Workflow"
          />
          <NavIcon
            icon={FileText}
            active={currentView === 'post'}
            onClick={() => setCurrentView('post')}
            title="Content"
          />
        </nav>

        <div className="mt-auto">
          <NavIcon
            icon={Settings}
            active={currentView === 'settings'}
            onClick={() => setCurrentView('settings')}
            title="Settings"
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 bg-[#1a1a1a]">
        {/* Header */}
        <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-[#1a1a1a]/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-400 capitalize">
              {currentView.replace('results', 'Discovery Results')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <ApiSelector />
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-auto relative scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function NavIcon({ icon: Icon, active, onClick, title }: { icon: any, active: boolean, onClick: () => void, title: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`
                w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200
                ${active
          ? 'bg-blue-500/10 text-blue-400 shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)]'
          : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/50'}
            `}
    >
      <Icon size={20} strokeWidth={active ? 2.5 : 2} />
    </button>
  );
}

export default App;

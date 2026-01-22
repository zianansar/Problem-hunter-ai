import './App.css';
import { useStore } from './lib/store';
import { SearchView } from './views/SearchView';
import { ResultsView } from './views/ResultsView';
import { SolutionsView } from './views/SolutionsView';
import { WorkflowView } from './views/WorkflowView';
import { PostView } from './views/PostView';

function App() {
  const { currentView } = useStore();

  switch (currentView) {
    case 'search':
      return <SearchView />;
    case 'results':
      return <ResultsView />;
    case 'solutions':
      return <SolutionsView />;
    case 'workflow':
      return <WorkflowView />;
    case 'post':
      return <PostView />;
    default:
      return <SearchView />;
  }
}

export default App;

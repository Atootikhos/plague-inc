import './App.css';
import Dashboard from './components/Dashboard';
import GameLoop from './game/GameLoop';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="container mx-auto p-4">
        <GameLoop />
        <Dashboard />
        {/* The rest of the UI will be built in the next steps */}
      </div>
    </div>
  );
}

export default App;

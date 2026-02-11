import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ExercisePlayer from './pages/ExercisePlayer';
import PlanManagement from './pages/PlanManagement';
import Auth from './pages/Auth';
import Insights from './pages/Insights';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exercise" element={<ExercisePlayer />} />
        <Route path="/plan" element={<PlanManagement />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </Router>
  );
}

export default App;

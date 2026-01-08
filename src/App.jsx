import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CreateSurvey from './pages/CreateSurvey';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateSurvey />} />
          <Route path="/surveys" element={<Dashboard />} />
          <Route path="/analytics" element={<ComingSoon page="Analytics" />} />
          <Route path="/settings" element={<ComingSoon page="Settings" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

// Placeholder component for routes under construction
function ComingSoon({ page }) {
  return (
    <div className="max-w-4xl mx-auto text-center py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {page} - Coming Soon
        </h1>
        <p className="text-gray-600">
          This page is under construction and will be available soon.
        </p>
      </div>
    </div>
  );
}

export default App;

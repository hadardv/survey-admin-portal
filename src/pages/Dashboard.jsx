import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, RefreshCw, AlertCircle } from 'lucide-react';
import api from '../services/api';
import SurveyCard from '../components/SurveyCard';
import Button from '../components/Button';

export default function Dashboard() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchSurveys = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/api/surveys');
      
      if (response.data.success) {
        setSurveys(response.data.data);
      } else {
        setError('Failed to fetch surveys');
      }
    } catch (err) {
      console.error('Error fetching surveys:', err);
      setError(err.response?.data?.error || 'Failed to connect to server. Make sure the API is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const handleCreateNew = () => {
    navigate('/create');
  };

  const handleRefresh = () => {
    fetchSurveys();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading surveys...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                Error Loading Surveys
              </h3>
              <p className="text-red-700 mb-4">{error}</p>
              <div className="flex space-x-3">
                <Button onClick={handleRefresh} variant="danger" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                <Button onClick={handleCreateNew} variant="outline" size="sm">
                  Create New Survey
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">
              View and manage all your surveys in one place
            </p>
          </div>
          <div className="flex space-x-3">
            <Button onClick={handleRefresh} variant="secondary" size="md">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button onClick={handleCreateNew} variant="primary" size="md">
              <Plus className="w-4 h-4 mr-2" />
              Create New Survey
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Surveys</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{surveys.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Votes</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {surveys.reduce((sum, survey) => sum + (survey.totalVotes || 0), 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Surveys</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {surveys.filter(s => (s.totalVotes || 0) > 0).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Plus className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Surveys Grid */}
      {surveys.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
            <AlertCircle className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No surveys yet
          </h3>
          <p className="text-gray-600 mb-6">
            Get started by creating your first survey
          </p>
          <Button onClick={handleCreateNew} variant="primary" size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Create Your First Survey
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {surveys.map((survey) => (
            <SurveyCard key={survey._id} survey={survey} />
          ))}
        </div>
      )}
    </div>
  );
}


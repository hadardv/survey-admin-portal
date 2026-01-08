import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Calendar, TrendingUp } from 'lucide-react';
import PropTypes from 'prop-types';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f43f5e'];

export default function SurveyCard({ survey }) {
  // Prepare data for recharts
  const chartData = survey.options.map((option, index) => ({
    name: option.length > 20 ? option.substring(0, 20) + '...' : option,
    fullName: option,
    votes: survey.votes[index] || 0,
  }));

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Card Header */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {survey.title}
        </h3>
        <p className="text-gray-600 mb-4">
          {survey.question}
        </p>
        
        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(survey.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-4 h-4" />
            <span className="font-semibold">{survey.totalVotes || 0} votes</span>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="p-6 bg-gray-50">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Vote Distribution</h4>
        
        {survey.totalVotes > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
                        <p className="font-semibold text-gray-900">{payload[0].payload.fullName}</p>
                        <p className="text-blue-600 font-bold">{payload[0].value} votes</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="votes" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-48 flex items-center justify-center bg-gray-100 rounded-lg">
            <p className="text-gray-500 text-sm">No votes yet</p>
          </div>
        )}
      </div>

      {/* Options List */}
      <div className="p-6 border-t border-gray-200">
        <div className="space-y-2">
          {survey.options.map((option, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-gray-700 flex-1">{option}</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${survey.totalVotes > 0 ? (survey.votes[index] / survey.totalVotes) * 100 : 0}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                </div>
                <span className="text-gray-900 font-semibold w-12 text-right">
                  {survey.votes[index] || 0}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

SurveyCard.propTypes = {
  survey: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    question: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
    votes: PropTypes.arrayOf(PropTypes.number).isRequired,
    totalVotes: PropTypes.number,
    createdAt: PropTypes.string.isRequired,
  }).isRequired,
};


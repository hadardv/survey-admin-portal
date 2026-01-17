import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Calendar, TrendingUp, MessageSquare } from 'lucide-react';
import PropTypes from 'prop-types';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f43f5e'];

export default function SurveyCard({ survey }) {
  const isFreeText = survey.type === 'free-text';
  
  const chartData = isFreeText ? [] : survey.options.map((option, index) => ({
    name: option.length > 20 ? option.substring(0, 20) + '...' : option,
    fullName: option,
    votes: survey.votes[index] || 0,
  }));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="overflow-hidden bg-white rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl">
      {/* Card Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-start mb-2">
          <h3 className="flex-1 text-xl font-bold text-gray-900">
            {survey.title}
          </h3>
          {isFreeText && (
            <span className="px-2 py-1 ml-2 text-xs font-semibold text-purple-700 bg-purple-100 rounded">
              Free Text
            </span>
          )}
        </div>
        <p className="mb-4 text-gray-600">
          {survey.question}
        </p>
        
        {/* Meta Info */}
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(survey.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            {isFreeText ? (
              <>
                <MessageSquare className="w-4 h-4" />
                <span className="font-semibold">{survey.totalResponses || 0} responses</span>
              </>
            ) : (
              <>
                <TrendingUp className="w-4 h-4" />
                <span className="font-semibold">{survey.totalVotes || 0} votes</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Chart/Responses Section */}
      <div className="p-6 bg-gray-50">
        {isFreeText ? (
          <>
            <h4 className="mb-4 text-sm font-semibold text-gray-700">Recent Responses</h4>
            {survey.responses && survey.responses.length > 0 ? (
              <div className="overflow-y-auto space-y-2 max-h-64">
                {survey.responses.slice(0, 5).map((response, index) => (
                  <div key={index} className="p-3 bg-white rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-700">&ldquo;{response}&rdquo;</p>
                  </div>
                ))}
                {survey.responses.length > 5 && (
                  <p className="pt-2 text-xs text-center text-gray-500">
                    + {survey.responses.length - 5} more responses
                  </p>
                )}
              </div>
            ) : (
              <div className="flex justify-center items-center h-48 bg-gray-100 rounded-lg">
                <p className="text-sm text-gray-500">No responses yet</p>
              </div>
            )}
          </>
        ) : (
          <>
            <h4 className="mb-4 text-sm font-semibold text-gray-700">Vote Distribution</h4>
            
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
                          <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-lg">
                            <p className="font-semibold text-gray-900">{payload[0].payload.fullName}</p>
                            <p className="font-bold text-blue-600">{payload[0].value} votes</p>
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
              <div className="flex justify-center items-center h-48 bg-gray-100 rounded-lg">
                <p className="text-sm text-gray-500">No votes yet</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Options List (only for multiple choice) */}
      {!isFreeText && (
        <div className="p-6 border-t border-gray-200">
          <div className="space-y-2">
            {survey.options.map((option, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="flex-1 text-gray-700">{option}</span>
                <div className="flex items-center space-x-2">
                  <div className="overflow-hidden w-16 h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${survey.totalVotes > 0 ? (survey.votes[index] / survey.totalVotes) * 100 : 0}%`,
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />
                  </div>
                  <span className="w-12 font-semibold text-right text-gray-900">
                    {survey.votes[index] || 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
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


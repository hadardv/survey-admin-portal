import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ArrowLeft, Check } from 'lucide-react';
import api from '../services/api';
import Button from '../components/Button';
import Card from '../components/Card';

export default function CreateSurvey() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    question: '',
    type: 'multiple-choice',
    options: ['', '']
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({
      ...prev,
      options: newOptions
    }));
    if (errors.options) {
      setErrors(prev => ({ ...prev, options: '' }));
    }
  };

  const addOption = () => {
    setFormData(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const removeOption = (index) => {
    if (formData.options.length <= 2) {
      setErrors(prev => ({
        ...prev,
        options: 'Survey must have at least 2 options'
      }));
      return;
    }
    const newOptions = formData.options.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title must be less than 200 characters';
    }

    if (!formData.question.trim()) {
      newErrors.question = 'Question is required';
    } else if (formData.question.length > 500) {
      newErrors.question = 'Question must be less than 500 characters';
    }

    if (formData.type === 'multiple-choice') {
      const validOptions = formData.options.filter(opt => opt.trim() !== '');
      if (validOptions.length < 2) {
        newErrors.options = 'Please provide at least 2 non-empty options';
      }

      const emptyOptions = formData.options.some(opt => opt.trim() === '');
      if (emptyOptions && validOptions.length >= 2) {
        newErrors.options = 'Please remove or fill in empty options';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccessMessage('');

    try {
      const surveyData = {
        title: formData.title.trim(),
        question: formData.question.trim(),
        type: formData.type
      };

      if (formData.type === 'multiple-choice') {
        const cleanOptions = formData.options.filter(opt => opt.trim() !== '');
        surveyData.options = cleanOptions;
      }

      const response = await api.post('/api/surveys', surveyData);

      if (response.data.success) {
        setSuccessMessage('Survey created successfully!');
        setTimeout(() => {
          navigate('/');
        }, 1500);
      }
    } catch (error) {
      console.error('Error creating survey:', error);
      setErrors({
        submit: error.response?.data?.error || 'Failed to create survey. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Button
          onClick={() => navigate('/')}
          variant="secondary"
          size="sm"
          className="mb-4"
        >
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Dashboard
        </Button>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Create New Survey
        </h1>
        <p className="text-gray-600">
          Create a new survey with custom questions and options
        </p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="flex items-center p-4 mb-6 bg-green-50 rounded-lg border border-green-200">
          <Check className="mr-3 w-5 h-5 text-green-600" />
          <span className="font-medium text-green-800">{successMessage}</span>
        </div>
      )}

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block mb-2 text-sm font-semibold text-gray-700">
              Survey Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Customer Satisfaction Survey"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {formData.title.length}/200 characters
            </p>
          </div>

          {/* Question */}
          <div>
            <label htmlFor="question" className="block mb-2 text-sm font-semibold text-gray-700">
              Survey Question *
            </label>
            <textarea
              id="question"
              name="question"
              value={formData.question}
              onChange={handleChange}
              placeholder="e.g., How satisfied are you with our service?"
              rows="3"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none ${
                errors.question ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.question && (
              <p className="mt-1 text-sm text-red-600">{errors.question}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {formData.question.length}/500 characters
            </p>
          </div>

          {/* Survey Type */}
          <div>
            <label className="block mb-3 text-sm font-semibold text-gray-700">
              Response Type *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, type: 'multiple-choice' }))}
                className={`p-4 border-2 rounded-lg transition ${
                  formData.type === 'multiple-choice'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
              >
                <div className="text-left">
                  <div className="mb-1 font-semibold text-gray-900">Multiple Choice</div>
                  <div className="text-sm text-gray-600">Respondents choose from predefined options</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, type: 'free-text', options: [] }))}
                className={`p-4 border-2 rounded-lg transition ${
                  formData.type === 'free-text'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
              >
                <div className="text-left">
                  <div className="mb-1 font-semibold text-gray-900">Free Text</div>
                  <div className="text-sm text-gray-600">Respondents write their own answers</div>
                </div>
              </button>
            </div>
          </div>

          {/* Options (only for multiple choice) */}
          {formData.type === 'multiple-choice' && (
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Options * (minimum 2)
              </label>
              <div className="space-y-3">
                {formData.options.map((option, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1 px-4 py-3 rounded-lg border border-gray-300 transition outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      disabled={formData.options.length <= 2}
                      className={`px-4 py-3 rounded-lg transition ${
                        formData.options.length <= 2
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-red-50 text-red-600 hover:bg-red-100'
                      }`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
              {errors.options && (
                <p className="mt-2 text-sm text-red-600">{errors.options}</p>
              )}
              
              {/* Add Option Button */}
              <button
                type="button"
                onClick={addOption}
                className="flex items-center mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                <Plus className="mr-1 w-4 h-4" />
                Add Another Option
              </button>
            </div>
          )}

          {/* Submit Error */}
          {errors.submit && (
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <p className="text-red-800">{errors.submit}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              className="flex-1"
            >
              {loading ? 'Creating...' : 'Create Survey'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => navigate('/')}
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>

      {/* Preview */}
      {(formData.title || formData.question) && (
        <Card title="Preview" className="mt-6">
          <div className="space-y-4">
            {formData.title && (
              <div>
                <h3 className="text-xl font-bold text-gray-900">{formData.title}</h3>
              </div>
            )}
            {formData.question && (
              <div>
                <p className="text-gray-700">{formData.question}</p>
              </div>
            )}
            {formData.type === 'multiple-choice' && formData.options.some(opt => opt.trim()) && (
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-600">Options:</p>
                <ul className="space-y-2">
                  {formData.options
                    .filter(opt => opt.trim())
                    .map((option, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="flex justify-center items-center mr-3 w-6 h-6 text-sm font-medium text-blue-600 bg-blue-100 rounded-full">
                          {index + 1}
                        </span>
                        {option}
                      </li>
                    ))}
                </ul>
              </div>
            )}
            {formData.type === 'free-text' && (
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-600">Response Type:</p>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="italic text-gray-500">Respondents will write their answer here...</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

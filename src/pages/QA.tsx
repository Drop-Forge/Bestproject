import React, { useState } from 'react';
import { MessageSquare, Send, Copy, Save, Settings } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const AI_MODELS = ['GPT-4', 'Claude-3', 'Gemini Pro', 'Llama 2'];
const QA_MODES = ['Concise', 'Explain like I\'m 15', 'Exam-Style Long Answer'] as const;

export const QA: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedMode, setSelectedMode] = useState<typeof QA_MODES[number]>('Concise');
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState('');
  
  const { addQA, selectedModels, setSelectedModel } = useAppStore();
  const { user } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !user) return;

    setIsLoading(true);
    
    // Mock AI response based on mode
    const mockResponses = {
      'Concise': `Quick answer: ${prompt.includes('derivative') ? 'The derivative represents the rate of change of a function.' : 'Here\'s a brief explanation of your question.'}`,
      'Explain like I\'m 15': `Let me break this down simply: ${prompt.includes('derivative') ? 'Think of a derivative like the speedometer in a car - it tells you how fast something is changing at any moment.' : 'Imagine this concept like something you use every day...'}`,
      'Exam-Style Long Answer': `**Comprehensive Analysis:**\n\n1. **Introduction:** ${prompt.includes('derivative') ? 'Derivatives are fundamental concepts in calculus...' : 'This topic requires detailed examination...'}\n\n2. **Main Content:** [Detailed explanation would follow]\n\n3. **Examples:** [Relevant examples]\n\n4. **Conclusion:** [Summary and key takeaways]`
    };
    
    setTimeout(() => {
      const answer = mockResponses[selectedMode];
      setCurrentAnswer(answer);
      setIsLoading(false);
      
      const qa = {
        userId: user.id,
        prompt,
        mode: selectedMode,
        model: selectedModels.qa,
        answer,
        savedAt: new Date().toISOString()
      };
      
      addQA(qa);
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentAnswer);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Q&A Assistant</h1>
        <p className="text-gray-600">Get instant, intelligent answers to any study question</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Ask your question</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                  placeholder="e.g., What is the derivative of x² and how do I calculate it step by step?"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Response Mode</label>
                  <select
                    value={selectedMode}
                    onChange={(e) => setSelectedMode(e.target.value as typeof QA_MODES[number])}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {QA_MODES.map(mode => (
                      <option key={mode} value={mode}>{mode}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">AI Model</label>
                  <select
                    value={selectedModels.qa}
                    onChange={(e) => setSelectedModel('qa', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {AI_MODELS.map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white py-3 rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating Answer...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Get Answer
                  </>
                )}
              </button>
            </form>
          </div>

          {currentAnswer && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">AI Response</h3>
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <div className="whitespace-pre-line text-gray-800 leading-relaxed">
                  {currentAnswer}
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
                Generated by {selectedModels.qa} in {selectedMode} mode
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Settings className="w-5 h-5 text-gray-600 mr-2" />
              <h3 className="font-semibold text-gray-900">Model Settings</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Default Q&A Model</label>
                <select
                  value={selectedModels.qa}
                  onChange={(e) => setSelectedModel('qa', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {AI_MODELS.map(model => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-700">
                  <strong>Mode Guide:</strong><br />
                  • Concise: Quick, direct answers<br />
                  • ELI15: Simple explanations<br />
                  • Exam-Style: Detailed, structured responses
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Questions</h3>
            <div className="space-y-3">
              {/* Mock recent questions */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-800 font-medium">What is photosynthesis?</p>
                <p className="text-xs text-gray-500 mt-1">5 minutes ago</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-800 font-medium">Explain Newton's laws</p>
                <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
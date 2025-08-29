import React, { useState } from 'react';
import { Plus, BookOpen, Brain, Upload, Type } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import { Deck } from '../types';

export const Flashcards: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [inputMethod, setInputMethod] = useState<'text' | 'upload'>('text');
  
  const { decks, addDeck, selectedModels } = useAppStore();
  const { user } = useAuthStore();

  const handleCreateDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    // Mock AI flashcard generation
    const mockCards = [
      {
        id: '1',
        question: 'What is the derivative of x²?',
        answer: '2x',
        difficulty: 1,
        nextReview: new Date().toISOString(),
        interval: 1,
        ease: 2.5,
        reviews: 0
      },
      {
        id: '2',
        question: 'What is the integral of 2x?',
        answer: 'x² + C',
        difficulty: 1,
        nextReview: new Date().toISOString(),
        interval: 1,
        ease: 2.5,
        reviews: 0
      }
    ];

    const newDeck: Omit<Deck, 'id'> = {
      userId: user.id,
      title,
      source: inputMethod === 'text' ? 'Manual Input' : 'File Upload',
      cards: mockCards,
      stats: {
        totalCards: mockCards.length,
        masteredCards: 0,
        studyTime: 0
      },
      createdAt: new Date().toISOString()
    };

    addDeck(newDeck);
    setShowCreateModal(false);
    setTitle('');
    setSource('');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Flashcards</h1>
          <p className="text-gray-600">AI-powered spaced repetition learning</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Deck
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {decks.length === 0 ? (
          <div className="col-span-full bg-gray-50 rounded-2xl p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Flashcard Decks Yet</h3>
            <p className="text-gray-500 mb-6">
              Create your first deck from notes, PDFs, or by typing your content.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Create Your First Deck
            </button>
          </div>
        ) : (
          decks.map((deck) => (
            <div
              key={deck.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-xl flex items-center justify-center mr-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{deck.title}</h3>
                  <p className="text-sm text-gray-500">{deck.stats.totalCards} cards</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progress</span>
                  <span className="text-gray-900 font-medium">
                    {deck.stats.masteredCards}/{deck.stats.totalCards}
                  </span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(deck.stats.masteredCards / deck.stats.totalCards) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                  Study
                </button>
                <button className="flex-1 bg-gray-50 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                  Review
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center mb-6">
              <Brain className="w-6 h-6 text-blue-500 mr-2" />
              <h3 className="text-xl font-semibold text-gray-900">Create AI Flashcard Deck</h3>
            </div>
            
            <form onSubmit={handleCreateDeck} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deck Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Calculus Derivatives"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Input Method</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setInputMethod('text')}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      inputMethod === 'text'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Type className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                    <div className="font-medium text-gray-900">Type Content</div>
                    <div className="text-sm text-gray-500">Enter your notes directly</div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setInputMethod('upload')}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      inputMethod === 'upload'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Upload className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
                    <div className="font-medium text-gray-900">Upload File</div>
                    <div className="text-sm text-gray-500">PDF, TXT, or URL</div>
                  </button>
                </div>
              </div>

              {inputMethod === 'text' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Study Material</label>
                  <textarea
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={6}
                    placeholder="Paste your notes, definitions, or study material here. AI will generate flashcards automatically."
                    required
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload File or URL</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Drop files here or click to upload</p>
                    <p className="text-sm text-gray-500">PDF, TXT files or paste a URL</p>
                    <input
                      type="file"
                      accept=".pdf,.txt"
                      className="mt-4"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setSource(file.name);
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <Brain className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="font-medium text-blue-900">AI Model: {selectedModels.flashcards}</span>
                </div>
                <p className="text-sm text-blue-700">
                  AI will analyze your content and generate question-answer pairs optimized for spaced repetition.
                </p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-4 py-3 rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-200"
                >
                  Generate Flashcards
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
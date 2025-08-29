import React, { useEffect } from 'react';
import { Quote } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { DailyQuote as DailyQuoteType } from '../../types';

const DISCIPLINE_QUOTES = [
  {
    text: "Success is where preparation and opportunity meet.",
    author: "Bobby Unser",
    sourceUrl: "https://example.com"
  },
  {
    text: "The expert in anything was once a beginner.",
    author: "Helen Hayes",
    sourceUrl: "https://example.com"
  },
  {
    text: "Learning never exhausts the mind.",
    author: "Leonardo da Vinci",
    sourceUrl: "https://example.com"
  },
  {
    text: "The only way to learn mathematics is to do mathematics.",
    author: "Paul Halmos",
    sourceUrl: "https://example.com"
  },
  {
    text: "Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.",
    author: "Richard Feynman",
    sourceUrl: "https://example.com"
  }
];

export const DailyQuote: React.FC = () => {
  const { dailyQuote, setDailyQuote } = useAppStore();

  useEffect(() => {
    const today = new Date().toDateString();
    
    // Check if we need a new quote for today
    if (!dailyQuote || dailyQuote.dayKey !== today) {
      // Get a deterministic quote based on the day
      const dayIndex = new Date().getDay();
      const quote = DISCIPLINE_QUOTES[dayIndex % DISCIPLINE_QUOTES.length];
      
      const newQuote: DailyQuoteType = {
        id: Math.random().toString(36).substr(2, 9),
        text: quote.text,
        author: quote.author,
        sourceUrl: quote.sourceUrl,
        dayKey: today
      };
      
      setDailyQuote(newQuote);
    }
  }, [dailyQuote, setDailyQuote]);

  if (!dailyQuote) return null;

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-6 mb-8">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
          <Quote className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <blockquote className="text-lg text-gray-800 font-medium leading-relaxed mb-2">
            "{dailyQuote.text}"
          </blockquote>
          <cite className="text-sm text-gray-600">— {dailyQuote.author}</cite>
        </div>
      </div>
    </div>
  );
};
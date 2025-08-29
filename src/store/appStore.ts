import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, Deck, QA, RevisionTopic, PointsEvent, DailyQuote } from '../types';

interface AppState {
  tasks: Task[];
  decks: Deck[];
  qaHistory: QA[];
  revisionTopics: RevisionTopic[];
  pointsHistory: PointsEvent[];
  dailyQuote: DailyQuote | null;
  selectedModels: {
    flashcards: string;
    qa: string;
  };
  
  // Actions
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addDeck: (deck: Omit<Deck, 'id'>) => void;
  addQA: (qa: Omit<QA, 'id'>) => void;
  addPointsEvent: (event: Omit<PointsEvent, 'id'>) => void;
  setDailyQuote: (quote: DailyQuote) => void;
  setSelectedModel: (feature: 'flashcards' | 'qa', model: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      tasks: [],
      decks: [],
      qaHistory: [],
      revisionTopics: [],
      pointsHistory: [],
      dailyQuote: null,
      selectedModels: {
        flashcards: 'GPT-4',
        qa: 'Claude-3'
      },

      addTask: (taskData) => {
        const task = { ...taskData, id: Math.random().toString(36).substr(2, 9) };
        set({ tasks: [...get().tasks, task] });
      },

      updateTask: (id, updates) => {
        set({
          tasks: get().tasks.map(task => 
            task.id === id ? { ...task, ...updates } : task
          )
        });
      },

      deleteTask: (id) => {
        set({ tasks: get().tasks.filter(task => task.id !== id) });
      },

      addDeck: (deckData) => {
        const deck = { ...deckData, id: Math.random().toString(36).substr(2, 9) };
        set({ decks: [...get().decks, deck] });
      },

      addQA: (qaData) => {
        const qa = { ...qaData, id: Math.random().toString(36).substr(2, 9) };
        set({ qaHistory: [...get().qaHistory, qa] });
      },

      addPointsEvent: (eventData) => {
        const event = { ...eventData, id: Math.random().toString(36).substr(2, 9) };
        set({ pointsHistory: [...get().pointsHistory, event] });
      },

      setDailyQuote: (quote) => {
        set({ dailyQuote: quote });
      },

      setSelectedModel: (feature, model) => {
        set({
          selectedModels: { ...get().selectedModels, [feature]: model }
        });
      }
    }),
    {
      name: 'app-storage',
    }
  )
);
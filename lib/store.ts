import { create } from 'zustand'
import { User, VoiceRecognitionState } from '@/types'

/**
 * Global state management using Zustand
 * Manages user session, voice recognition, and UI state
 */

interface AppState {
  // User state
  user: User | null
  setUser: (user: User | null) => void
  
  // Voice recognition state
  voiceState: VoiceRecognitionState
  setVoiceState: (state: Partial<VoiceRecognitionState>) => void
  
  // UI state
  isSidebarOpen: boolean
  toggleSidebar: () => void
  
  // Chat state
  isTyping: boolean
  setIsTyping: (typing: boolean) => void
  
  // Language preference
  language: 'english' | 'hindi'
  setLanguage: (lang: 'english' | 'hindi') => void
}

export const useAppStore = create<AppState>((set) => ({
  // User state
  user: null,
  setUser: (user) => set({ user }),
  
  // Voice recognition state
  voiceState: {
    isListening: false,
    transcript: '',
    interimTranscript: '',
    error: null,
  },
  setVoiceState: (newState) =>
    set((state) => ({
      voiceState: { ...state.voiceState, ...newState },
    })),
  
  // UI state
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  
  // Chat state
  isTyping: false,
  setIsTyping: (typing) => set({ isTyping: typing }),
  
  // Language preference
  language: 'english',
  setLanguage: (lang) => set({ language: lang }),
}))

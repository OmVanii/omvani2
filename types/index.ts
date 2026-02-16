/**
 * Database types for Supabase tables
 */

export interface User {
  id: string
  email: string
  full_name: string | null
  age: number | null
  subscription_tier: 'trial' | 'pro' | 'premium' | 'expired'
  trial_start_date: string | null
  trial_end_date: string | null
  subscription_start_date: string | null
  subscription_end_date: string | null
  razorpay_customer_id: string | null
  razorpay_subscription_id: string | null
  created_at: string
  updated_at: string
}

export interface ChatMessage {
  id: string
  user_id: string
  message: string
  response: string
  scripture_references: ScriptureReference[]
  created_at: string
}

export interface ScriptureReference {
  text: string
  source: string
  translation: string
}

export interface Bhajan {
  id: string
  title: string
  artist: string | null
  deity: string
  language: 'hindi' | 'sanskrit' | 'english'
  audio_url: string
  lyrics: string
  meaning: string | null
  duration: number | null
  thumbnail_url: string | null
  created_at: string
}

export interface Temple {
  id: string
  name: string
  deity: string
  address: string
  city: string
  state: string
  latitude: number
  longitude: number
  phone: string | null
  website: string | null
  photo_url: string | null
  created_at: string
}

export interface SubscriptionPlan {
  id: string
  name: 'pro' | 'premium'
  price_inr: number
  razorpay_plan_id: string
  features: string[]
}

// Voice recognition types
export interface VoiceRecognitionState {
  isListening: boolean
  transcript: string
  interimTranscript: string
  error: string | null
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

export interface GrokChatResponse {
  answer: string
  scripture_references: ScriptureReference[]
  disclaimer: string
}

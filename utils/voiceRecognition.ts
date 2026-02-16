'use client'

import { useEffect, useRef } from 'react'
import { useAppStore } from '@/lib/store'

/**
 * Custom hook for Web Speech API voice recognition
 * Supports both English and Hindi speech recognition
 */
export function useVoiceRecognition() {
  const { voiceState, setVoiceState, language } = useAppStore()
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    // Check if browser supports Speech Recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      
      if (!SpeechRecognition) {
        setVoiceState({ error: 'Speech recognition not supported in this browser' })
        return
      }

      recognitionRef.current = new SpeechRecognition()
      const recognition = recognitionRef.current

      // Configure recognition
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = language === 'hindi' ? 'hi-IN' : 'en-IN'

      // Handle results
      recognition.onresult = (event: any) => {
        let interimTranscript = ''
        let finalTranscript = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' '
          } else {
            interimTranscript += transcript
          }
        }

        setVoiceState({
          transcript: voiceState.transcript + finalTranscript,
          interimTranscript,
        })
      }

      // Handle errors
      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setVoiceState({
          isListening: false,
          error: `Error: ${event.error}`,
        })
      }

      // Handle end
      recognition.onend = () => {
        if (voiceState.isListening) {
          // Restart if still supposed to be listening
          recognition.start()
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [language])

  const startListening = () => {
    if (recognitionRef.current && !voiceState.isListening) {
      setVoiceState({ 
        isListening: true, 
        error: null,
        transcript: '',
        interimTranscript: ''
      })
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && voiceState.isListening) {
      setVoiceState({ isListening: false })
      recognitionRef.current.stop()
    }
  }

  const resetTranscript = () => {
    setVoiceState({ 
      transcript: '', 
      interimTranscript: '' 
    })
  }

  return {
    isListening: voiceState.isListening,
    transcript: voiceState.transcript,
    interimTranscript: voiceState.interimTranscript,
    error: voiceState.error,
    startListening,
    stopListening,
    resetTranscript,
  }
}

/**
 * Text-to-speech utility
 * Speaks responses back to the user
 */
export function speakText(text: string, lang: 'en-IN' | 'hi-IN' = 'en-IN') {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.9
    utterance.pitch = 1

    window.speechSynthesis.speak(utterance)
  }
}

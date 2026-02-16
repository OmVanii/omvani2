'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, MicOff, Volume2, Loader2, Copy, Check } from 'lucide-react'
import { useVoiceRecognition, speakText } from '@/utils/voiceRecognition'
import { useAppStore } from '@/lib/store'
import { ChatMessage as ChatMessageType, ScriptureReference } from '@/types'

export default function AIChatComponent() {
  const [messages, setMessages] = useState<ChatMessageType[]>([])
  const [inputText, setInputText] = useState('')
  const { isTyping, setIsTyping, language, setLanguage } = useAppStore()
  const [copied, setCopied] = useState<string | null>(null)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const {
    isListening,
    transcript,
    interimTranscript,
    error: voiceError,
    startListening,
    stopListening,
    resetTranscript
  } = useVoiceRecognition()

  // Update input text when voice transcript changes
  useEffect(() => {
    if (transcript) {
      setInputText(transcript)
    }
  }, [transcript])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [inputText])

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return

    const userMessage = inputText.trim()
    setInputText('')
    resetTranscript()
    setIsTyping(true)

    try {
      // Call API to get AI response
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage,
          language: language 
        })
      })

      const data = await response.json()

      if (data.success) {
        const newMessage: ChatMessageType = {
          id: Date.now().toString(),
          user_id: 'current-user',
          message: userMessage,
          response: data.data.answer,
          scripture_references: data.data.scripture_references || [],
          created_at: new Date().toISOString()
        }

        setMessages([...messages, newMessage])

        // Speak the response if needed
        // speakText(data.data.answer, language === 'hindi' ? 'hi-IN' : 'en-IN')
      }
    } catch (error) {
      console.error('Chat error:', error)
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const toggleVoice = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const speakResponse = (text: string) => {
    speakText(text, language === 'hindi' ? 'hi-IN' : 'en-IN')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header with Language Toggle */}
      <div className="bg-white border-b border-saffron-100 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold text-gradient-spiritual">
              AI Spiritual Guru
            </h2>
            <p className="text-sm text-gray-600">
              Ask questions rooted in Vedic wisdom
            </p>
          </div>
          
          {/* Language Toggle */}
          <div className="flex items-center gap-2 bg-saffron-50 rounded-lg p-1">
            <button
              onClick={() => setLanguage('english')}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
                language === 'english'
                  ? 'bg-white text-saffron-600 shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('hindi')}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
                language === 'hindi'
                  ? 'bg-white text-saffron-600 shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-saffron-50/30 to-sacred-50/30">
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="text-8xl mb-4">ॐ</div>
            <h3 className="text-2xl font-display font-bold text-gray-700 mb-2">
              Namaste! How may I guide you today?
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Ask me anything about Sanatan Dharma, scriptures, rituals, or spiritual practices. 
              I'll provide answers rooted in authentic Vedic texts.
            </p>
            
            {/* Suggested Questions */}
            <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {[
                'What is the meaning of Dharma?',
                'Explain the concept of Karma',
                'How do I start meditation?',
                'What are the four Purusharthas?'
              ].map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(question)}
                  className="card-spiritual text-left hover:scale-105 transition-transform"
                >
                  <p className="text-gray-700">{question}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* User Message */}
              <div className="chat-message chat-message-user">
                <p className="text-gray-900">{message.message}</p>
              </div>

              {/* AI Response */}
              <div className="chat-message chat-message-assistant">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {message.response}
                    </p>

                    {/* Scripture References */}
                    {message.scripture_references.map((ref, refIndex) => (
                      <div key={refIndex} className="scripture-reference mt-4">
                        <p className="shloka">{ref.text}</p>
                        <p className="translation">{ref.translation}</p>
                        <p className="source">— {ref.source}</p>
                      </div>
                    ))}

                    {/* Disclaimer */}
                    <div className="disclaimer-box mt-4">
                      <p className="text-xs">
                        ⚠️ This is AI guidance based on scriptures. For personal spiritual matters, 
                        please consult a living guru or acharya.
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => speakResponse(message.response)}
                      className="p-2 hover:bg-saffron-50 rounded-lg transition-colors"
                      title="Speak response"
                    >
                      <Volume2 className="w-5 h-5 text-saffron-600" />
                    </button>
                    <button
                      onClick={() => copyToClipboard(message.response, message.id)}
                      className="p-2 hover:bg-saffron-50 rounded-lg transition-colors"
                      title="Copy to clipboard"
                    >
                      {copied === message.id ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-gray-600"
          >
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-saffron-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-saffron-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-saffron-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span className="text-sm">Guru is contemplating...</span>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-saffron-100 bg-white p-4">
        {voiceError && (
          <div className="mb-2 text-sm text-red-600">
            {voiceError}
          </div>
        )}
        
        {isListening && (
          <div className="mb-2 bg-saffron-50 border border-saffron-200 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-saffron-700">Listening...</span>
            </div>
            {interimTranscript && (
              <p className="text-sm text-gray-600 italic">{interimTranscript}</p>
            )}
          </div>
        )}

        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={language === 'hindi' ? 'अपना प्रश्न यहाँ लिखें...' : 'Type your question here...'}
            className="flex-1 textarea-spiritual min-h-[60px] max-h-[200px]"
            disabled={isTyping}
            rows={1}
          />
          
          <button
            onClick={toggleVoice}
            className={`p-4 rounded-lg transition-all ${
              isListening
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-saffron-50 text-saffron-600 hover:bg-saffron-100'
            }`}
            title={isListening ? 'Stop listening' : 'Start voice input'}
          >
            {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            className="btn-primary p-4 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Send message"
          >
            {isTyping ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Send className="w-6 h-6" />
            )}
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-2 text-center">
          Press Enter to send • Shift + Enter for new line
        </p>
      </div>
    </div>
  )
}

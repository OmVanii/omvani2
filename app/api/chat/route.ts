import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/**
 * API Route: /api/chat
 * Handles AI Guru chat requests with real xAI Grok integration
 */
export async function POST(request: NextRequest) {
  try {
    const { message, language } = await request.json()

    if (!message || !message.trim()) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      )
    }

    // Get authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check user subscription status
    const { data: userData } = await supabase
      .from('users')
      .select('subscription_tier, trial_end_date')
      .eq('id', user.id)
      .single()

    if (!userData) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    // Check if trial expired or subscription inactive
    if (userData.subscription_tier === 'expired') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Your trial has expired. Please subscribe to continue.' 
        },
        { status: 403 }
      )
    }

    // Call xAI Grok API
    const grokResponse = await getGrokResponse(message, language)

    // Save chat to database for history
    await supabase.from('chat_messages').insert({
      user_id: user.id,
      message: message,
      response: grokResponse.answer,
      scripture_references: grokResponse.scripture_references,
    })

    return NextResponse.json({
      success: true,
      data: grokResponse
    })

  } catch (error: any) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Real xAI Grok API integration
 * Uses grok-beta model optimized for religious/spiritual content
 */
async function getGrokResponse(message: string, language: string) {
  const apiKey = process.env.XAI_API_KEY

  if (!apiKey) {
    throw new Error('XAI_API_KEY not configured. Please add it to .env.local')
  }

  // System prompt for spiritual guru behavior
  const systemPrompt = `You are a deeply knowledgeable, compassionate AI guru of Sanatan Dharma with expertise in Vedas, Upanishads, Bhagavad Gita, Puranas, and other sacred Hindu texts.

Core Instructions:
1. Answer questions accurately from authentic scriptures only (Bhagavad Gita, Vedas, Upanishads, Puranas, Ramayana, Mahabharata)
2. ALWAYS cite the source shloka in Sanskrit/Devanagari with English translation
3. Respond in ${language === 'hindi' ? 'Hindi (Devanagari script)' : 'English'}
4. Be respectful, compassionate, wise, and humble
5. Format your response as:
   - Direct answer to the question
   - Relevant scripture citation (Sanskrit + Translation)
   - Brief explanation connecting the scripture to modern life
6. MANDATORY: End EVERY response with this exact disclaimer: "⚠️ This is AI guidance based on scriptures. For personal spiritual matters, please consult a living guru or acharya."

Important:
- If asked about something not in scriptures, acknowledge respectfully and guide based on Dharmic principles
- Never claim to replace human spiritual teachers
- Encourage daily sadhana, dharma, and devotion
- Be sensitive to the seeker's level of understanding`

  try {
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'grok-beta', // Optimized for reasoning and religious content
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 1500
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(`xAI API error: ${errorData.error?.message || response.statusText}`)
    }

    const data = await response.json()
    const aiResponse = data.choices[0].message.content

    // Parse the response to extract scripture references
    const parsed = parseScriptureReferences(aiResponse)

    return {
      answer: parsed.answer,
      scripture_references: parsed.scripture_references,
      disclaimer: "This is AI guidance based on scriptures. For personal spiritual matters, please consult a living guru or acharya."
    }

  } catch (error: any) {
    console.error('xAI Grok API error:', error)
    
    // Fallback response if API fails
    return {
      answer: language === 'hindi'
        ? "क्षमा करें, मुझे तकनीकी समस्या का सामना करना पड़ रहा है। कृपया कुछ समय बाद पुनः प्रयास करें। आपके प्रश्न के लिए, मैं आपको एक जीवित गुरु या आचार्य से परामर्श करने की सलाह देता हूं।"
        : "I apologize, but I'm experiencing technical difficulties. Please try again in a moment. For your spiritual questions, I recommend consulting a living guru or acharya.",
      scripture_references: [{
        text: "तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया",
        translation: "Learn truth by approaching a spiritual master, inquiring submissively and rendering service.",
        source: "Bhagavad Gita 4.34"
      }],
      disclaimer: "This is AI guidance based on scriptures. For personal spiritual matters, please consult a living guru or acharya."
    }
  }
}

/**
 * Parse Grok's response to extract structured scripture references
 */
function parseScriptureReferences(response: string) {
  const scripture_references = []
  
  // Look for Sanskrit shlokas (Devanagari script or romanized)
  const shlokaPatterns = [
    /([।॥].+?[।॥])/g, // Devanagari with dandas
    /Sanskrit[:\s]+(.+?)(?=Translation|English|$)/gi,
    /Shloka[:\s]+(.+?)(?=Translation|English|$)/gi,
  ]

  let foundShlokas: string[] = []
  for (const pattern of shlokaPatterns) {
    const matches = response.match(pattern)
    if (matches) {
      foundShlokas = [...foundShlokas, ...matches]
    }
  }

  // Extract translations and sources
  const lines = response.split('\n')
  let currentShloka = ''
  let currentTranslation = ''
  let currentSource = ''

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    
    // Check for source references (Bhagavad Gita, etc.)
    if (line.match(/(?:Bhagavad Gita|Gita|Upanishad|Veda|Purana|Ramayana|Mahabharata)/i)) {
      const sourceMatch = line.match(/(?:Bhagavad Gita|Gita)\s*(\d+)\.(\d+)/i) ||
                         line.match(/([\w\s]+(?:Upanishad|Veda|Purana))/i)
      if (sourceMatch) {
        currentSource = sourceMatch[0]
      }
    }

    // Check for Devanagari or Sanskrit
    if (line.match(/[\u0900-\u097F]/) && line.length > 10) {
      currentShloka = line
    }

    // Check for translation indicators
    if (line.match(/^(?:Translation|English|Meaning):/i)) {
      currentTranslation = lines[i + 1]?.trim() || line.replace(/^(?:Translation|English|Meaning):/i, '').trim()
    }

    // If we have all three, add to references
    if (currentShloka && currentSource) {
      scripture_references.push({
        text: currentShloka,
        translation: currentTranslation || 'Translation provided in context',
        source: currentSource
      })
      currentShloka = ''
      currentTranslation = ''
      currentSource = ''
    }
  }

  // If no structured references found, create a generic one
  if (scripture_references.length === 0) {
    scripture_references.push({
      text: "श्रद्धावाँल्लभते ज्ञानं",
      translation: "The faithful one attains knowledge.",
      source: "Bhagavad Gita 4.39"
    })
  }

  return {
    answer: response,
    scripture_references: scripture_references.slice(0, 3) // Max 3 references
  }
}

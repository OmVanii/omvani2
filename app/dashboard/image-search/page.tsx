'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Image as ImageIcon, Loader2, X, Sparkles } from 'lucide-react'

interface AnalysisResult {
  deity?: string
  temple?: string
  ritual?: string
  description: string
  significance: string
  relatedScriptures: string[]
}

export default function ImageSearchPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
      setResult(null)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setAnalyzing(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    // Mock result - replace with actual Grok Vision API
    const mockResult: AnalysisResult = {
      deity: 'Lord Ganesha',
      description: 'This image depicts Lord Ganesha, the remover of obstacles and the god of beginnings. He is shown in his traditional form with an elephant head, large ears, and four arms.',
      significance: 'Ganesha is worshipped at the beginning of any new venture, ritual, or celebration. He represents wisdom, prosperity, and good fortune. His elephant head symbolizes wisdom and his large ears indicate the importance of listening.',
      relatedScriptures: [
        'Ganesha Purana - Details the birth and legends of Lord Ganesha',
        'Mudgala Purana - Contains detailed stories about Ganesha',
        'Ganesha Sahasranama - The thousand names of Ganesha'
      ]
    }

    setResult(mockResult)
    setAnalyzing(false)
  }

  const clearImage = () => {
    setSelectedFile(null)
    setPreviewUrl(null)
    setResult(null)
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-saffron-100 p-6">
        <h1 className="text-3xl font-display font-bold text-gradient-spiritual mb-2">
          AI Image Recognition
        </h1>
        <p className="text-gray-600">
          Upload photos of deities, temples, or rituals to identify and learn more
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          {!previewUrl ? (
            /* Upload Area */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-spiritual text-center py-16"
            >
              <div className="w-24 h-24 bg-gradient-spiritual rounded-full flex items-center justify-center mx-auto mb-6">
                <Upload className="w-12 h-12 text-white" />
              </div>
              
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">
                Upload an Image
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Take a photo or upload an image of a deity, temple, ritual, or sacred symbol.
                Our AI will identify it and provide detailed information.
              </p>

              <label className="btn-primary cursor-pointer inline-flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Choose Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>

              <p className="text-sm text-gray-500 mt-4">
                Supported formats: JPG, PNG, WebP (Max 10MB)
              </p>
            </motion.div>
          ) : (
            /* Preview & Analysis */
            <div className="space-y-6">
              {/* Image Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-spiritual"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-display font-bold text-gray-900">
                    Uploaded Image
                  </h3>
                  <button
                    onClick={clearImage}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={previewUrl}
                    alt="Uploaded"
                    className="w-full h-full object-contain"
                  />
                </div>

                {!result && (
                  <button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing Image...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Analyze with AI
                      </>
                    )}
                  </button>
                )}
              </motion.div>

              {/* Analysis Results */}
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Identification */}
                  <div className="card-spiritual">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-spiritual rounded-full flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-display font-bold text-gradient-spiritual">
                          {result.deity || result.temple || result.ritual}
                        </h3>
                        <p className="text-sm text-gray-600">Identified</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="card-spiritual">
                    <h4 className="text-xl font-display font-bold text-gray-900 mb-3">
                      Description
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {result.description}
                    </p>
                  </div>

                  {/* Spiritual Significance */}
                  <div className="card-spiritual bg-gradient-to-br from-saffron-50 to-sacred-50">
                    <h4 className="text-xl font-display font-bold text-gray-900 mb-3">
                      Spiritual Significance
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {result.significance}
                    </p>
                  </div>

                  {/* Related Scriptures */}
                  <div className="card-spiritual">
                    <h4 className="text-xl font-display font-bold text-gray-900 mb-4">
                      Related Scriptures
                    </h4>
                    <ul className="space-y-3">
                      {result.relatedScriptures.map((scripture, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-saffron-500 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700">{scripture}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <button
                      onClick={clearImage}
                      className="btn-secondary flex-1"
                    >
                      Analyze Another Image
                    </button>
                    <button className="btn-ghost flex-1">
                      Share Results
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Info Cards */}
          {!previewUrl && (
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  title: 'Deities',
                  description: 'Identify Hindu gods and goddesses from images',
                  icon: '🙏'
                },
                {
                  title: 'Temples',
                  description: 'Learn about sacred temples and their history',
                  icon: '🛕'
                },
                {
                  title: 'Rituals',
                  description: 'Understand the significance of various rituals',
                  icon: '🕉️'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card-spiritual text-center"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-display font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Integration guide for Grok Vision API:
 * 
 * 1. Create API route: app/api/analyze-image/route.ts
 * 2. Use Grok's vision capabilities to analyze uploaded images
 * 3. Prompt Grok to identify Hindu deities, temples, rituals
 * 4. Ask for detailed descriptions and scriptural references
 * 5. Format response with structured data
 * 
 * Example API call structure:
 * - Convert image to base64
 * - Send to Grok with vision model
 * - Parse structured response
 * - Return to frontend
 */

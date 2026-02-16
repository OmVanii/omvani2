'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Play, Pause, Music, Heart } from 'lucide-react'

interface Bhajan {
  id: string
  title: string
  artist: string
  deity: string
  language: string
  duration: string
  lyrics: string
  meaning: string
  thumbnail: string
}

export default function BhajansPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPlaying, setCurrentPlaying] = useState<string | null>(null)
  const [selectedBhajan, setSelectedBhajan] = useState<Bhajan | null>(null)

  // Mock bhajans data - replace with actual database
  const bhajans: Bhajan[] = [
    {
      id: '1',
      title: 'Om Jai Jagdish Hare',
      artist: 'Traditional',
      deity: 'Vishnu',
      language: 'Hindi',
      duration: '5:30',
      lyrics: 'ओम जय जगदीश हरे, स्वामी जय जगदीश हरे\nभक्त जनों के संकट, दास जनों के संकट\nक्षण में दूर करे, ओम जय जगदीश हरे',
      meaning: 'A universal aarti praising Lord Vishnu as the remover of devotees\' troubles',
      thumbnail: '🙏'
    },
    {
      id: '2',
      title: 'Shiv Tandav Stotram',
      artist: 'Ravana',
      deity: 'Shiva',
      language: 'Sanskrit',
      duration: '8:45',
      lyrics: 'जटा टवी गलज्जल प्रवाह पावितस्थले\nगलेऽवलम्ब्य लम्बितां भुजङ्ग तुङ्ग मालिकाम्',
      meaning: 'A powerful hymn describing Lord Shiva\'s cosmic dance',
      thumbnail: '🕉️'
    },
    {
      id: '3',
      title: 'Hanuman Chalisa',
      artist: 'Tulsidas',
      deity: 'Hanuman',
      language: 'Hindi',
      duration: '7:20',
      lyrics: 'श्री गुरु चरन सरोज रज, निज मन मुकुरु सुधारि\nबरनउँ रघुबर बिमल जसु, जो दायकु फल चारि',
      meaning: 'Forty verses in praise of Lord Hanuman, bestowing strength and courage',
      thumbnail: '🐒'
    },
    {
      id: '4',
      title: 'Gayatri Mantra',
      artist: 'Vedic',
      deity: 'Savitri (Sun)',
      language: 'Sanskrit',
      duration: '3:15',
      lyrics: 'ॐ भूर्भुवः स्वः। तत्सवितुर्वरेण्यं\nभर्गो देवस्य धीमहि। धियो यो नः प्रचोदयात्॥',
      meaning: 'The most sacred Vedic mantra for enlightenment and wisdom',
      thumbnail: '☀️'
    }
  ]

  const filteredBhajans = bhajans.filter(bhajan =>
    bhajan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bhajan.deity.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bhajan.language.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const togglePlay = (id: string) => {
    setCurrentPlaying(currentPlaying === id ? null : id)
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-saffron-100 p-6">
        <h1 className="text-3xl font-display font-bold text-gradient-spiritual mb-2">
          Bhajans & Mantras Library
        </h1>
        <p className="text-gray-600">
          Immerse yourself in divine music and sacred chants
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white border-b border-saffron-100 p-4">
        <div className="max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title, deity, or language..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-spiritual pl-12"
            />
          </div>
        </div>
      </div>

      {/* Bhajans Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBhajans.map((bhajan, index) => (
            <motion.div
              key={bhajan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card-spiritual hover:scale-105 cursor-pointer"
              onClick={() => setSelectedBhajan(bhajan)}
            >
              {/* Thumbnail */}
              <div className="w-full h-48 bg-gradient-spiritual rounded-lg mb-4 flex items-center justify-center text-8xl">
                {bhajan.thumbnail}
              </div>

              {/* Title & Artist */}
              <h3 className="text-xl font-display font-bold text-gray-900 mb-1">
                {bhajan.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3">{bhajan.artist}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-saffron-100 text-saffron-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {bhajan.deity}
                </span>
                <span className="bg-divine-100 text-divine-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {bhajan.language}
                </span>
                <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {bhajan.duration}
                </span>
              </div>

              {/* Play Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  togglePlay(bhajan.id)
                }}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {currentPlaying === bhajan.id ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Play
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {filteredBhajans.length === 0 && (
          <div className="text-center py-12">
            <Music className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No bhajans found matching your search</p>
          </div>
        )}
      </div>

      {/* Bhajan Details Modal */}
      {selectedBhajan && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="text-6xl">{selectedBhajan.thumbnail}</div>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-gray-900">
                      {selectedBhajan.title}
                    </h2>
                    <p className="text-gray-600">{selectedBhajan.artist}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedBhajan(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <button
                onClick={() => togglePlay(selectedBhajan.id)}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {currentPlaying === selectedBhajan.id ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Play Now
                  </>
                )}
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Lyrics */}
              <div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                  Lyrics
                </h3>
                <div className="bg-saffron-50 rounded-lg p-4 text-hindi text-lg leading-relaxed">
                  {selectedBhajan.lyrics.split('\n').map((line, i) => (
                    <p key={i} className="mb-2">{line}</p>
                  ))}
                </div>
              </div>

              {/* Meaning */}
              <div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                  Meaning
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {selectedBhajan.meaning}
                </p>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <p className="text-sm text-gray-600">Deity</p>
                  <p className="font-semibold text-gray-900">{selectedBhajan.deity}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Language</p>
                  <p className="font-semibold text-gray-900">{selectedBhajan.language}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold text-gray-900">{selectedBhajan.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Artist</p>
                  <p className="font-semibold text-gray-900">{selectedBhajan.artist}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Placeholder for audio player */}
      {currentPlaying && (
        <div className="bg-white border-t border-saffron-200 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-spiritual w-1/3 animate-pulse"></div>
                </div>
              </div>
              <span className="text-sm text-gray-600">2:15 / 5:30</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Globe, Navigation, Search } from 'lucide-react'

interface Temple {
  id: string
  name: string
  deity: string
  address: string
  city: string
  state: string
  phone?: string
  website?: string
  distance?: string
  latitude: number
  longitude: number
}

export default function TemplesPage() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null)

  // Mock temples data - replace with actual database
  const temples: Temple[] = [
    {
      id: '1',
      name: 'Siddhivinayak Temple',
      deity: 'Lord Ganesha',
      address: 'SK Bole Marg, Prabhadevi',
      city: 'Mumbai',
      state: 'Maharashtra',
      phone: '+91 22 2430 2368',
      website: 'https://siddhivinayak.org',
      distance: '2.5 km',
      latitude: 19.0176,
      longitude: 72.8308
    },
    {
      id: '2',
      name: 'Mahalaxmi Temple',
      deity: 'Goddess Lakshmi',
      address: 'Bhulabhai Desai Marg',
      city: 'Mumbai',
      state: 'Maharashtra',
      phone: '+91 22 2352 4347',
      distance: '3.1 km',
      latitude: 18.9826,
      longitude: 72.8088
    },
    {
      id: '3',
      name: 'Mumbadevi Temple',
      deity: 'Goddess Mumba',
      address: 'Zaveri Bazaar',
      city: 'Mumbai',
      state: 'Maharashtra',
      phone: '+91 22 2342 4995',
      distance: '4.8 km',
      latitude: 18.9470,
      longitude: 72.8347
    }
  ]

  const getLocation = () => {
    setLoading(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
          setLoading(false)
        },
        (error) => {
          console.error('Error getting location:', error)
          setLoading(false)
          alert('Unable to get your location. Please enable location services.')
        }
      )
    } else {
      setLoading(false)
      alert('Geolocation is not supported by your browser')
    }
  }

  const filteredTemples = temples.filter(temple =>
    temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    temple.deity.toLowerCase().includes(searchQuery.toLowerCase()) ||
    temple.city.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-saffron-100 p-6">
        <h1 className="text-3xl font-display font-bold text-gradient-spiritual mb-2">
          Mandir Locator
        </h1>
        <p className="text-gray-600">
          Find sacred temples near you
        </p>
      </div>

      {/* Search & Location */}
      <div className="bg-white border-b border-saffron-100 p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search temples by name, deity, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-spiritual pl-12"
            />
          </div>
          <button
            onClick={getLocation}
            disabled={loading}
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            <Navigation className="w-5 h-5" />
            {loading ? 'Getting Location...' : 'Near Me'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Temples List */}
        <div className="w-full lg:w-1/2 overflow-y-auto p-6 space-y-4">
          {filteredTemples.map((temple, index) => (
            <motion.div
              key={temple.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`card-spiritual cursor-pointer ${
                selectedTemple?.id === temple.id ? 'ring-2 ring-saffron-500' : ''
              }`}
              onClick={() => setSelectedTemple(temple)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-900">
                    {temple.name}
                  </h3>
                  <p className="text-saffron-600 font-semibold">{temple.deity}</p>
                </div>
                {temple.distance && (
                  <span className="bg-saffron-100 text-saffron-700 text-sm font-semibold px-3 py-1 rounded-full">
                    {temple.distance}
                  </span>
                )}
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p>{temple.address}, {temple.city}, {temple.state}</p>
                </div>
                
                {temple.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <a href={`tel:${temple.phone}`} className="hover:text-saffron-600">
                      {temple.phone}
                    </a>
                  </div>
                )}
                
                {temple.website && (
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 flex-shrink-0" />
                    <a 
                      href={temple.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-saffron-600 truncate"
                    >
                      Visit Website
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${temple.latitude},${temple.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 text-center text-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  Get Directions
                </a>
                <button className="btn-ghost flex-1 text-sm">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}

          {filteredTemples.length === 0 && (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No temples found</p>
              <p className="text-gray-500 text-sm mt-2">Try a different search or enable location</p>
            </div>
          )}
        </div>

        {/* Map */}
        <div className="hidden lg:block lg:w-1/2 bg-gray-100 relative">
          {selectedTemple ? (
            <div className="h-full flex items-center justify-center bg-gradient-to-br from-saffron-100 to-sacred-100">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">🗺️</div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  {selectedTemple.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {selectedTemple.address}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedTemple.name + ' ' + selectedTemple.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <MapPin className="w-5 h-5" />
                  Open in Google Maps
                </a>
                <p className="text-xs text-gray-500 mt-4">
                  Google Maps integration requires API key
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center bg-gradient-to-br from-saffron-100 to-sacred-100">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">🛕</div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  Select a Temple
                </h3>
                <p className="text-gray-600">
                  Click on a temple from the list to view its location on the map
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Google Maps Integration Guide:
 * 
 * 1. Get API Key from Google Cloud Console:
 *    - Enable Maps JavaScript API
 *    - Enable Places API
 *    - Add to NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
 * 
 * 2. Install @googlemaps/js-api-loader:
 *    npm install @googlemaps/js-api-loader
 * 
 * 3. Initialize map:
 *    const loader = new Loader({
 *      apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
 *      version: "weekly",
 *    });
 * 
 * 4. Add markers for temples
 * 5. Enable directions and navigation
 */

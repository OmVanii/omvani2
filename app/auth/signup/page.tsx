'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    age: '',
    agreeToAge: false
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validate age
      const age = parseInt(formData.age)
      if (isNaN(age) || age < 14) {
        setError('You must be at least 14 years old to use OmVani')
        setLoading(false)
        return
      }

      if (!formData.agreeToAge) {
        setError('Please confirm you are 14 years or older')
        setLoading(false)
        return
      }

      const supabase = createClient()

      // Sign up the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
            age: age,
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Calculate trial dates
        const trialStartDate = new Date()
        const trialEndDate = new Date()
        trialEndDate.setDate(trialEndDate.getDate() + 7)

        // Insert user data into users table
        const { error: insertError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            email: formData.email,
            full_name: formData.fullName,
            age: age,
            subscription_tier: 'trial',
            trial_start_date: trialStartDate.toISOString(),
            trial_end_date: trialEndDate.toISOString(),
          })

        if (insertError) throw insertError

        // Redirect to dashboard
        router.push('/dashboard')
      }
    } catch (err: any) {
      console.error('Signup error:', err)
      setError(err.message || 'An error occurred during signup')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 via-sacred-50 to-divine-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-4">
            <span className="text-6xl">ॐ</span>
            <div>
              <h1 className="text-4xl font-display font-bold text-gradient-spiritual">OmVani</h1>
              <p className="text-sm text-gray-600">Your AI Spiritual Companion</p>
            </div>
          </Link>
        </div>

        {/* Signup Card */}
        <div className="card-spiritual">
          <h2 className="text-3xl font-display font-bold text-center mb-2 text-gray-900">
            Begin Your Journey
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Start your 7-day free trial. No credit card required.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="input-spiritual"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-spiritual"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input-spiritual"
                placeholder="At least 6 characters"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Age
              </label>
              <input
                type="number"
                required
                min={14}
                max={120}
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="input-spiritual"
                placeholder="Must be 14 or older"
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="agreeToAge"
                checked={formData.agreeToAge}
                onChange={(e) => setFormData({ ...formData, agreeToAge: e.target.checked })}
                className="mt-1 w-5 h-5 text-saffron-600 border-saffron-300 rounded focus:ring-saffron-500"
              />
              <label htmlFor="agreeToAge" className="text-sm text-gray-700">
                I confirm that I am 14 years of age or older and agree to the{' '}
                <a href="#" className="text-saffron-600 hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-saffron-600 hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Start Free Trial'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-saffron-600 font-semibold hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p className="flex items-center justify-center gap-2 mb-2">
            <span className="text-green-600">✓</span> 7-day free trial
          </p>
          <p className="flex items-center justify-center gap-2 mb-2">
            <span className="text-green-600">✓</span> No credit card required
          </p>
          <p className="flex items-center justify-center gap-2">
            <span className="text-green-600">✓</span> Cancel anytime
          </p>
        </div>
      </motion.div>
    </div>
  )
}

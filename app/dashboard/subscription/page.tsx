'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, CreditCard, AlertCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/lib/store'

export default function SubscriptionPage() {
  const { user } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [trialDaysLeft, setTrialDaysLeft] = useState(0)

  useEffect(() => {
    if (user?.trial_end_date) {
      const endDate = new Date(user.trial_end_date)
      const today = new Date()
      const diffTime = endDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      setTrialDaysLeft(Math.max(0, diffDays))
    }
  }, [user])

  const plans = [
    {
      id: 'pro',
      name: 'Pro',
      price: 199,
      features: [
        'Unlimited AI Guru conversations',
        'Full Bhajans & Mantras library',
        'AI Image Recognition',
        'Temple locator',
        'Voice chat (Hindi + English)',
        'Priority support',
        'Ad-free experience'
      ],
      highlighted: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 399,
      features: [
        'Everything in Pro',
        'Advanced scripture analysis',
        'Personalized spiritual path guidance',
        'Daily meditation reminders',
        'Exclusive content library',
        'One-on-one consultation booking',
        'VIP support',
        'Early access to new features'
      ],
      highlighted: true
    }
  ]

  const handleSubscribe = async (planId: string, price: number) => {
    setLoading(true)

    try {
      // Step 1: Create Razorpay order via API
      const response = await fetch('/api/create-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, amount: price })
      })

      const { orderId, razorpayKey } = await response.json()

      // Step 2: Initialize Razorpay checkout
      const options = {
        key: razorpayKey,
        amount: price * 100, // Amount in paise
        currency: 'INR',
        name: 'OmVani',
        description: `${planId === 'pro' ? 'Pro' : 'Premium'} Monthly Subscription`,
        order_id: orderId,
        handler: async function (response: any) {
          // Payment successful
          console.log('Payment successful:', response)
          
          // Verify payment on backend
          const verifyResponse = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              planId
            })
          })

          if (verifyResponse.ok) {
            alert('Subscription activated successfully!')
            window.location.reload()
          }
        },
        prefill: {
          email: user?.email || '',
          contact: ''
        },
        theme: {
          color: '#f97316' // Saffron color
        }
      }

      // Load Razorpay script dynamically
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.async = true
      script.onload = () => {
        const razorpay = new (window as any).Razorpay(options)
        razorpay.open()
      }
      document.body.appendChild(script)

    } catch (error) {
      console.error('Subscription error:', error)
      alert('Failed to initiate subscription. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-gradient-spiritual mb-2">
            Your Subscription
          </h1>
          <p className="text-gray-600 text-lg">
            Choose the plan that fits your spiritual journey
          </p>
        </div>

        {/* Current Status */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-spiritual"
          >
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
              Current Plan
            </h2>
            
            <div className="flex items-center justify-between">
              <div>
                {user.subscription_tier === 'trial' && (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-amber-600" />
                      <span className="text-xl font-bold text-gray-900">Free Trial</span>
                    </div>
                    <p className="text-gray-600">
                      {trialDaysLeft > 0 ? (
                        <>
                          <span className="font-bold text-saffron-600">{trialDaysLeft} days</span> remaining
                        </>
                      ) : (
                        <span className="text-red-600 font-bold">Trial expired</span>
                      )}
                    </p>
                  </>
                )}
                
                {user.subscription_tier === 'pro' && (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-5 h-5 text-green-600" />
                      <span className="text-xl font-bold text-gray-900">Pro Member</span>
                    </div>
                    <p className="text-gray-600">
                      Renews on {new Date(user.subscription_end_date!).toLocaleDateString()}
                    </p>
                  </>
                )}
                
                {user.subscription_tier === 'premium' && (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-5 h-5 text-saffron-600" />
                      <span className="text-xl font-bold text-gray-900">Premium Member</span>
                    </div>
                    <p className="text-gray-600">
                      Renews on {new Date(user.subscription_end_date!).toLocaleDateString()}
                    </p>
                  </>
                )}
              </div>

              {user.subscription_tier !== 'trial' && (
                <button className="btn-ghost">
                  Manage Subscription
                </button>
              )}
            </div>

            {user.subscription_tier === 'trial' && trialDaysLeft <= 3 && trialDaysLeft > 0 && (
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-900">Trial ending soon!</p>
                  <p className="text-sm text-amber-700">
                    Subscribe now to continue enjoying all features without interruption.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Pricing Plans */}
        <div>
          <h2 className="text-2xl font-display font-bold text-center text-gray-900 mb-8">
            Choose Your Plan
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl p-8 border-2 ${
                  plan.highlighted
                    ? 'border-saffron-500 bg-gradient-to-br from-saffron-50 to-sacred-50 shadow-2xl scale-105'
                    : 'border-saffron-200 bg-white shadow-lg'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-spiritual text-white px-6 py-1 rounded-full text-sm font-bold">
                      RECOMMENDED
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-3xl font-display font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-gradient-spiritual">
                      ₹{plan.price}
                    </span>
                    <span className="text-gray-600">/month</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSubscribe(plan.id, plan.price)}
                  disabled={loading || user?.subscription_tier === plan.id}
                  className={`w-full flex items-center justify-center gap-2 ${
                    plan.highlighted ? 'btn-primary' : 'btn-secondary'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {user?.subscription_tier === plan.id ? (
                    'Current Plan'
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Subscribe Now
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="card-spiritual">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {[
              {
                q: 'Can I cancel my subscription anytime?',
                a: 'Yes, you can cancel your subscription at any time. You will continue to have access until the end of your billing period.'
              },
              {
                q: 'What happens after my free trial ends?',
                a: 'After your 7-day trial ends, you will need to subscribe to continue using OmVani. Your data and chat history will be preserved.'
              },
              {
                q: 'Is my payment information secure?',
                a: 'Absolutely! We use Razorpay, a trusted and secure payment gateway. We never store your credit card information.'
              },
              {
                q: 'Can I upgrade or downgrade my plan?',
                a: 'Yes, you can upgrade or downgrade at any time. Changes will be reflected in your next billing cycle.'
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="text-center text-sm text-gray-600">
          <p className="mb-2">Secure payments powered by Razorpay</p>
          <div className="flex items-center justify-center gap-4">
            <span>💳 Credit Card</span>
            <span>•</span>
            <span>🏦 Debit Card</span>
            <span>•</span>
            <span>📱 UPI</span>
            <span>•</span>
            <span>🏢 Net Banking</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Razorpay Integration Guide:
 * 
 * 1. Sign up at https://razorpay.com
 * 2. Get API keys from Dashboard > Settings > API Keys
 * 3. Add to .env.local:
 *    NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id
 *    RAZORPAY_KEY_SECRET=your_key_secret
 * 
 * 4. Create API routes:
 *    - /api/create-subscription: Create Razorpay order
 *    - /api/verify-payment: Verify payment signature
 * 
 * 5. Install Razorpay Node SDK:
 *    npm install razorpay
 * 
 * 6. Handle webhooks for subscription management
 */

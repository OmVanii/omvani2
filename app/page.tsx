'use client'

import { motion } from 'framer-motion'
import { Sparkles, MessageCircle, Music, Image, MapPin, Shield, Zap, Heart } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  const features = [
    {
      icon: MessageCircle,
      title: 'AI Spiritual Guru',
      description: 'Ask questions and receive guidance rooted in authentic Vedic scriptures with Sanskrit shlokas and explanations',
      gradient: 'from-saffron-500 to-sacred-500'
    },
    {
      icon: Music,
      title: 'Sacred Bhajans & Mantras',
      description: 'Immerse yourself in divine music with lyrics, meanings, and audio for daily spiritual practice',
      gradient: 'from-sacred-500 to-divine-500'
    },
    {
      icon: Image,
      title: 'AI Image Recognition',
      description: 'Upload photos of deities, temples, or rituals and get detailed spiritual insights instantly',
      gradient: 'from-divine-500 to-amber-500'
    },
    {
      icon: MapPin,
      title: 'Mandir Locator',
      description: 'Discover sacred temples near you with detailed information and directions',
      gradient: 'from-amber-500 to-orange-500'
    }
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      age: 28,
      location: 'Mumbai',
      text: 'OmVani has deepened my understanding of the Gita. The AI guru explains complex shlokas in simple terms!',
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      age: 52,
      location: 'Delhi',
      text: 'As a senior citizen, I appreciate the large fonts and voice feature. It\'s like having a pandit ji at home.',
      rating: 5
    },
    {
      name: 'Ananya Patel',
      age: 19,
      location: 'USA (NRI)',
      text: 'Growing up abroad, OmVani helps me stay connected to my roots and learn about Sanatan Dharma.',
      rating: 5
    }
  ]

  const pricingPlans = [
    {
      name: 'Pro',
      price: '₹199',
      period: '/month',
      features: [
        'Unlimited AI Guru conversations',
        'Full Bhajans & Mantras library',
        'AI Image Recognition',
        'Temple locator',
        'Voice chat (Hindi + English)',
        'Priority support'
      ],
      highlighted: false
    },
    {
      name: 'Premium',
      price: '₹399',
      period: '/month',
      features: [
        'Everything in Pro, plus:',
        'Advanced scripture analysis',
        'Personalized spiritual path',
        'Daily meditation reminders',
        'Exclusive content library',
        'VIP support'
      ],
      highlighted: true
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 via-sacred-50 to-divine-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50 border-b border-saffron-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="text-5xl">ॐ</div>
              <div>
                <h1 className="text-3xl font-display font-bold text-gradient-spiritual">OmVani</h1>
                <p className="text-xs text-gray-600">Your AI Spiritual Companion</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <Link href="/auth/login" className="btn-ghost">
                Login
              </Link>
              <Link href="/auth/signup" className="btn-primary">
                Start Free Trial
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 om-decoration">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-saffron-100 text-saffron-700 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Now with Voice Chat in Hindi & English</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient-spiritual text-shadow-spiritual leading-tight">
              Your Personal AI Guru
              <br />
              <span className="text-4xl md:text-6xl">Rooted in Sacred Wisdom</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience authentic spiritual guidance powered by AI, deeply rooted in Vedic scriptures. 
              Ask questions, discover bhajans, identify deities, and find nearby temples.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/auth/signup" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
                Start 7-Day Free Trial
              </Link>
              <button className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
                Watch Demo
              </button>
            </div>
            
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                <span>100% Scripture-Based</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-saffron-600" />
                <span>Instant Responses</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                <span>10,000+ Happy Users</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-spiritual mb-4">
              Sacred Features for Modern Seekers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for a meaningful spiritual journey, beautifully crafted for all ages
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-feature group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 float-animation`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-spiritual mb-4">
              Simple. Sacred. Powerful.
            </h2>
          </motion.div>

          <div className="space-y-12">
            {[
              { 
                step: '1', 
                title: 'Sign Up & Start Free Trial',
                description: 'Create your account in 30 seconds. No credit card required for 7-day trial. Confirm you\'re 14+ and begin your journey.'
              },
              { 
                step: '2', 
                title: 'Ask Your Questions',
                description: 'Type or speak your spiritual questions in English or Hindi. Our AI Guru responds with scripture-based wisdom and authentic shlokas.'
              },
              { 
                step: '3', 
                title: 'Explore & Grow',
                description: 'Listen to bhajans, identify deities from photos, find temples near you. Everything you need for a deeper connection to Dharma.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-6 card-spiritual"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-spiritual flex items-center justify-center text-white text-2xl font-bold glow-spiritual">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-saffron-100 to-sacred-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-spiritual mb-4">
              Loved by Seekers Worldwide
            </h2>
            <p className="text-xl text-gray-600">Real stories from our spiritual community</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-saffron-200"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-divine-500 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-lg leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.age} years • {testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-spiritual mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Start with 7 days free. No credit card required.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-display font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-gradient-spiritual">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-600 text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  href="/auth/signup" 
                  className={plan.highlighted ? 'btn-primary w-full text-center block' : 'btn-secondary w-full text-center block'}
                >
                  Start Free Trial
                </Link>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-gray-600 mt-8">
            All plans include 7-day free trial • Cancel anytime • Secure payment via Razorpay
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-spiritual relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">ॐ</div>
          <div className="absolute bottom-10 right-10 text-9xl">ॐ</div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Begin Your Spiritual Journey Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of seekers who trust OmVani for authentic Vedic wisdom
          </p>
          <Link href="/auth/signup" className="inline-block bg-white text-saffron-600 font-bold text-lg px-12 py-4 rounded-lg shadow-2xl hover:scale-105 transition-transform duration-300">
            Start Your Free Trial
          </Link>
          <p className="text-white/80 mt-6">
            No credit card required • Ages 14+ welcome
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-4xl">ॐ</span>
                <span className="text-2xl font-display font-bold">OmVani</span>
              </div>
              <p className="text-gray-400">
                Your trusted AI companion for Sanatan Dharma spiritual guidance.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#features" className="hover:text-white">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="/auth/signup" className="hover:text-white">Free Trial</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">FAQs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2026 OmVani. All rights reserved. Made with 🙏 for Sanatan Dharma</p>
            <p className="mt-2 text-sm">
              This AI provides guidance based on scriptures. Always consult a living guru or acharya for personal spiritual matters.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

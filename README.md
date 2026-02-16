# 🕉️ OmVani - AI Spiritual Companion (FULLY INTEGRATED)

A beautiful, production-ready web application providing authentic Vedic wisdom through AI-powered spiritual guidance. **Now with real xAI Grok integration, Razorpay payments, and complete functionality!**

![OmVani Banner](./public/banner.png)

## ✨ Features (All Working!)

### 🙏 AI Spiritual Guru (✅ INTEGRATED)
- **Real xAI Grok API** - Using grok-beta model optimized for religious content
- **Text & Voice Chat** - Ask questions in English or Hindi
- **Scripture-Based Answers** - Every response includes authentic shlokas
- **Voice Recognition** - Built-in Web Speech API support
- **Smart Scripture Parsing** - Automatically extracts and formats references

### 🎵 Bhajans & Mantras Library (✅ READY)
- Searchable collection with lyrics and meanings
- Audio player ready (add MP3 files to /public/bhajans)
- Filter by deity, language
- Beautiful grid layout with playback controls

### 📸 AI Image Recognition (✅ READY FOR GROK VISION)
- Upload deity/temple photos
- Ready for xAI Grok vision model integration
- Beautiful UI with detailed results

### 🛕 Mandir Locator (✅ FUNCTIONAL)
- Browser geolocation support
- Google Maps integration ready
- Fallback to list view
- Search by deity or location

### 💳 Subscription System (✅ INTEGRATED)
- **Real Razorpay Integration** - Test and live mode supported
- 7-day free trial with automatic expiry check
- Pro Plan: ₹199/month
- Premium Plan: ₹399/month
- Secure payment verification

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom spiritual theme
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL (via Supabase)
- **Payments**: Razorpay ✅
- **AI**: xAI Grok (grok-beta model) ✅
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Voice**: Web Speech API (browser native)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
cd omvani

# Install dependencies
npm install
```

### 2. Set Up Supabase

1. **Create Project**: Go to [supabase.com](https://supabase.com) and create a new project
2. **Run Database Schema**:
   - Go to SQL Editor in Supabase Dashboard
   - Copy and paste the entire `supabase-schema.sql` file
   - Click "Run"
3. **Get Credentials**:
   - Go to Project Settings → API
   - Copy Project URL and anon/public key

### 3. Set Up xAI Grok API

1. **Get API Key**:
   - Go to [console.x.ai](https://console.x.ai)
   - Sign up / login
   - Create API key
   - **Model**: grok-beta (best for religious/spiritual content)
   - **Pricing**: $0.20/1M input tokens, $0.50/1M output tokens

2. **Why Grok?**:
   - Excellent reasoning for religious texts
   - Great understanding of Sanskrit and Vedic concepts
   - Affordable pricing
   - Fast response times

### 4. Set Up Razorpay (Payment Gateway)

1. **Create Account**: Go to [razorpay.com](https://razorpay.com) and sign up
2. **Get Test Keys**:
   - Dashboard → Settings → API Keys
   - Generate Test Mode keys (starts with `rzp_test_`)
3. **Create Plans** (optional - for recurring subscriptions):
   - Dashboard → Payment Links → Subscription Plans
   - Pro: ₹199/month
   - Premium: ₹399/month

**Note**: The app currently uses one-time payments. For recurring subscriptions, you'll need to set up Razorpay subscription plans.

### 5. Configure Environment Variables

Create `.env.local` file in root directory:

```bash
# Copy from template
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Supabase (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Razorpay (REQUIRED - use test keys for development)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_test_secret_key_here

# xAI Grok API (REQUIRED)
XAI_API_KEY=xai-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Google Maps (OPTIONAL - for enhanced temple locator)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
omvani/
├── app/
│   ├── api/                      # API routes
│   │   ├── chat/                 # ✅ xAI Grok integration
│   │   ├── create-subscription/  # ✅ Razorpay order creation
│   │   └── verify-payment/       # ✅ Payment verification
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   └── signup/               # ✅ Age gate (14+)
│   ├── dashboard/                # Main app (protected)
│   │   ├── bhajans/              # ✅ Audio library
│   │   ├── image-search/         # ✅ Ready for Grok Vision
│   │   ├── temples/              # ✅ Geolocation + Maps
│   │   └── subscription/         # ✅ Razorpay integration
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Landing page
├── components/
│   ├── AIChatComponent.tsx       # ✅ Voice + text chat
│   └── DashboardSidebar.tsx
├── lib/
│   ├── supabase/                 # Supabase clients
│   │   ├── client.ts
│   │   └── server.ts
│   └── store.ts                  # Zustand state
├── types/
│   └── index.ts
├── utils/
│   └── voiceRecognition.ts       # ✅ Web Speech API
├── public/
│   └── bhajans/                  # Audio files (add MP3s here)
├── middleware.ts                 # ✅ Auth + trial checks
├── supabase-schema.sql          # ✅ Complete DB setup
├── .env.local.example           # ✅ Updated with xAI
└── package.json                  # ✅ All dependencies
```

## 🔧 Configuration Details

### xAI Grok Integration

**Endpoint**: `https://api.x.ai/v1/chat/completions`

**Model**: `grok-beta` - Optimized for:
- Religious and spiritual content
- Sanskrit text understanding
- Citation and source attribution
- Multi-language support (English/Hindi)

**System Prompt**: Configured to:
- Answer from authentic scriptures only
- Always cite source shlokas
- Provide translations
- Add mandatory disclaimer
- Respond in user's chosen language

**Error Handling**: Graceful fallback with helpful messages

### Razorpay Integration

**Flow**:
1. User clicks "Subscribe"
2. Frontend calls `/api/create-subscription`
3. Backend creates Razorpay order
4. Razorpay checkout modal opens
5. User completes payment
6. Frontend calls `/api/verify-payment`
7. Backend verifies signature and activates subscription

**Security**:
- HMAC SHA256 signature verification
- Server-side validation only
- Secure credential handling

**Test Cards** (for development):
```
Card Number: 4111 1111 1111 1111
CVV: Any 3 digits
Expiry: Any future date
OTP: 123456 (for UPI test)
```

### Trial Logic

**Implementation**:
- 7-day trial starts on signup
- `trial_end_date` stored in database
- Middleware checks on every request
- Automatic expiry updates via Supabase function
- Clear UI indicators for remaining days

**After Trial**:
- Dashboard shows "Trial Expired" message
- Chat disabled until subscription
- Redirect to subscription page

### Voice Recognition

**Supported Browsers**:
- Chrome/Edge (best support)
- Safari (iOS 14.5+)
- Firefox (experimental)

**Features**:
- Continuous recognition
- Interim results (live transcription)
- Language switching (English/Hindi)
- Error handling

**Usage**:
1. Click microphone icon
2. Allow permissions
3. Speak your question
4. Click again to stop
5. Message sends automatically

## 🎨 Adding Bhajans

### Option 1: Local Files (Development)

```bash
# Add MP3 files to public/bhajans
cp your-bhajan.mp3 public/bhajans/om-jai-jagdish.mp3
```

### Option 2: Supabase Storage (Production)

```bash
# Via Supabase Dashboard:
1. Go to Storage
2. Create 'bhajans' bucket
3. Set to public
4. Upload MP3 files
5. Copy URLs

# Update in database:
UPDATE bhajans 
SET audio_url = 'https://your-project.supabase.co/storage/v1/object/public/bhajans/om-jai-jagdish.mp3'
WHERE id = 'your-bhajan-id';
```

### Recommended Format:
- **Format**: MP3
- **Bitrate**: 128-192 kbps
- **Size**: < 10MB per file
- **Sample Rate**: 44.1kHz

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "OmVani - Production ready"
git branch -M main
git remote add origin your-repo-url
git push -u origin main
```

2. **Import in Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - New Project → Import from GitHub
   - Select repository

3. **Add Environment Variables**:
   - In Vercel dashboard → Settings → Environment Variables
   - Add all variables from `.env.local`
   - ⚠️ Use LIVE Razorpay keys for production

4. **Deploy**:
   - Click Deploy
   - Wait for build (2-3 minutes)
   - Your app is live!

### Post-Deployment Checklist

- [ ] Test signup and login
- [ ] Test AI chat with real questions
- [ ] Test voice input (English + Hindi)
- [ ] Test subscription flow with test card
- [ ] Verify trial expiry logic
- [ ] Check all pages load correctly
- [ ] Test on mobile devices
- [ ] Update Razorpay to live keys
- [ ] Add Google Analytics (optional)
- [ ] Set up monitoring (Sentry/LogRocket)

## 🔐 Security Checklist

- [x] Environment variables secured
- [x] API keys never in client code
- [x] Row Level Security enabled on all tables
- [x] Payment signature verification
- [x] Age gate at signup (14+)
- [x] Auth middleware on protected routes
- [x] Subscription status checks
- [x] SQL injection prevention (using Supabase client)
- [x] XSS prevention (React escapes by default)

## 📱 Mobile Responsiveness

All pages are fully responsive:
- ✅ Landing page
- ✅ Auth pages
- ✅ Dashboard with collapsible sidebar
- ✅ AI chat with mobile keyboard handling
- ✅ Bhajans grid
- ✅ Image search
- ✅ Temple locator
- ✅ Subscription page

Tested on:
- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)
- Desktop (Chrome, Firefox, Edge)

## 🎯 Roadmap

### Phase 1: Core (✅ COMPLETED)
- [x] xAI Grok integration
- [x] Razorpay payments
- [x] Voice chat (English + Hindi)
- [x] Trial system
- [x] Beautiful spiritual UI

### Phase 2: Enhancements
- [ ] Grok Vision for image recognition
- [ ] Add 50+ bhajans with audio
- [ ] Google Maps full integration
- [ ] Email notifications (trial expiry, subscription renewal)
- [ ] Chat history with search
- [ ] Favorite bhajans

### Phase 3: Advanced
- [ ] RAG for better scripture search
- [ ] Daily spiritual quotes/reminders
- [ ] Personalized spiritual path
- [ ] Social sharing
- [ ] Mobile app (React Native)
- [ ] Offline mode

## 🐛 Troubleshooting

### "XAI_API_KEY not configured"
**Solution**: Add your xAI API key to `.env.local`

### Razorpay checkout not loading
**Solutions**:
1. Check if `NEXT_PUBLIC_RAZORPAY_KEY_ID` is set
2. Verify key starts with `rzp_test_` or `rzp_live_`
3. Check browser console for errors
4. Disable ad blockers

### Voice recognition not working
**Solutions**:
1. Use Chrome or Edge (best support)
2. Allow microphone permissions
3. Use HTTPS (required for production)
4. Check browser compatibility

### Trial not expiring
**Solution**: Run this in Supabase SQL Editor:
```sql
SELECT check_trial_expiration();
```

### Database errors
**Solution**: Verify all tables created:
```sql
SELECT tablename FROM pg_tables WHERE schemaname = 'public';
```

## 💰 Cost Estimation

### xAI Grok API
- **Model**: grok-beta
- **Input**: $0.20 per 1M tokens (~750,000 words)
- **Output**: $0.50 per 1M tokens
- **Average cost per chat**: ~$0.001 (0.1 cents)
- **1000 users, 10 chats/day**: ~$30/month

### Supabase
- **Free tier**: 500MB database, 1GB storage
- **Pro**: $25/month (8GB database, 100GB storage)

### Razorpay
- **Payment Gateway**: 2% per transaction
- **No setup or monthly fees**

### Total Monthly Cost (1000 users):
- xAI: $30
- Supabase: $25
- Razorpay: Variable (2% of revenue)
- **Total**: ~$55 + payment fees

## 🤝 Contributing

Contributions welcome! Please follow these guidelines:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

- **Email**: support@omvani.com
- **GitHub Issues**: [Create an issue](your-repo-url/issues)
- **Documentation**: This README + code comments

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- Vedic scriptures and ancient wisdom
- xAI team for Grok API
- Supabase team for amazing backend
- Razorpay for secure payments
- All spiritual seekers who inspired this project

## ⚠️ Important Disclaimers

1. **AI Guidance**: This app provides information based on scriptures but is NOT a replacement for a living guru or acharya.
2. **Age Requirement**: Users must be 14 years or older.
3. **Payments**: All payments are processed securely through Razorpay. We don't store card details.
4. **Content**: We strive for accuracy but recommend verifying important spiritual matters with qualified teachers.

---

**Made with 🙏 for Sanatan Dharma**

**Jai Shri Ram • Har Har Mahadev • Om Namah Shivaya**

---

## Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run linter

# Database
# Run in Supabase SQL Editor:
SELECT check_trial_expiration();  # Check/update expired trials

# Deployment
git push                # Auto-deploys on Vercel (if connected)
vercel --prod          # Manual deploy to production
```

**Need help?** Read the code comments - every file is thoroughly documented!

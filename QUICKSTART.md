# ⚡ Quick Start - Get Running in 10 Minutes

This guide gets you from zero to a working OmVani app in ~10 minutes.

## Prerequisites
- Node.js 18+ installed
- Accounts: Supabase, xAI, Razorpay (free signups, takes 5 min total)

---

## Step 1: Install (1 minute)

```bash
cd omvani
npm install
```

---

## Step 2: Supabase Setup (3 minutes)

1. Go to [supabase.com](https://supabase.com) → New Project
2. Wait for project creation
3. **SQL Editor** → New query → Paste entire `supabase-schema.sql` → Run
4. **Settings → API** → Copy URL and anon key
5. **Authentication → Providers** → Enable Email

---

## Step 3: xAI Grok (2 minutes)

1. Go to [console.x.ai](https://console.x.ai)
2. Sign up
3. **API Keys** → Create API Key → Copy it

---

## Step 4: Razorpay (2 minutes)

1. Go to [razorpay.com](https://razorpay.com)
2. Sign up
3. **Settings → API Keys** → Generate Test Key → Copy both keys

---

## Step 5: Configure (1 minute)

Create `.env.local`:

```env
# Supabase (from Step 2)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...

# xAI (from Step 3)
XAI_API_KEY=xai-xxxxx

# Razorpay (from Step 4)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your_secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Step 6: Run! (1 minute)

```bash
npm run dev
```

Open http://localhost:3000

---

## Test It Out

1. **Sign Up**: Click "Start Free Trial"
2. **AI Chat**: Ask "What is dharma?" → Get response with Sanskrit shloka ✅
3. **Voice**: Click mic → Speak → See transcription ✅
4. **Payment**: Test with card `4111 1111 1111 1111` ✅

---

## Next Steps

- Read [README.md](README.md) for full features
- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for production deployment
- Add audio files to `/public/bhajans/`
- Customize branding

---

**That's it! You're running! 🎉**

**Jai Shri Ram! 🙏**

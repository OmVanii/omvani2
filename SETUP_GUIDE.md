# 🚀 OmVani Complete Setup Guide

This guide walks you through setting up OmVani from scratch to production deployment.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Supabase Configuration](#supabase-configuration)
4. [xAI Grok Setup](#xai-grok-setup)
5. [Razorpay Integration](#razorpay-integration)
6. [Testing Locally](#testing-locally)
7. [Production Deployment](#production-deployment)
8. [Post-Launch](#post-launch)

---

## Prerequisites

### Required Accounts
- [ ] GitHub account (for code hosting)
- [ ] Supabase account (database & auth)
- [ ] xAI account (AI chat)
- [ ] Razorpay account (payments)
- [ ] Vercel account (deployment)

### Required Software
- [ ] Node.js 18+ installed
- [ ] npm or yarn
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

---

## Local Development Setup

### Step 1: Project Setup

```bash
# Navigate to project
cd omvani

# Install dependencies
npm install

# This will install:
# - Next.js 15
# - Supabase client
# - Razorpay SDK
# - Framer Motion
# - TypeScript
# - Tailwind CSS
# - And more...
```

### Step 2: Environment Variables

Create `.env.local`:

```bash
cp .env.local.example .env.local
```

You'll fill this in as we go through each service setup.

---

## Supabase Configuration

### Step 1: Create Project

1. Go to https://supabase.com
2. Click "New Project"
3. Fill in:
   - **Name**: OmVani
   - **Database Password**: (generate strong password - save it!)
   - **Region**: Choose closest to your users (e.g., Mumbai for India)
4. Click "Create new project"
5. Wait 2-3 minutes for project setup

### Step 2: Get API Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (long JWT token)
   - **service_role key**: `eyJhbGc...` (another JWT token)

3. Add to `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
```

### Step 3: Run Database Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click **"+ New query"**
3. Copy the entire content of `supabase-schema.sql`
4. Paste into the editor
5. Click **"Run"**
6. You should see: "Success. No rows returned"

This creates:
- ✅ `users` table
- ✅ `chat_messages` table
- ✅ `bhajans` table
- ✅ `temples` table
- ✅ `subscription_plans` table
- ✅ `scripture_embeddings` table (for future RAG)
- ✅ Row Level Security policies
- ✅ Functions and triggers

### Step 4: Configure Authentication

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Go to **Authentication** → **Email Templates**
4. Customize templates (optional):
   - Confirmation email
   - Reset password email
   - Magic link email

### Step 5: Create Storage Buckets

1. Go to **Storage**
2. Create bucket named `bhajans`:
   - Public bucket: Yes
   - File size limit: 50MB
   - Allowed MIME types: `audio/mpeg, audio/mp3`
3. Create bucket named `temple-photos`:
   - Public bucket: Yes
   - File size limit: 10MB
   - Allowed MIME types: `image/jpeg, image/png, image/webp`

---

## xAI Grok Setup

### Step 1: Get API Key

1. Go to https://console.x.ai
2. Sign up / Login (use GitHub or email)
3. Go to **API Keys**
4. Click **"Create API Key"**
5. Name it: "OmVani Production"
6. Copy the key (starts with `xai-`)

### Step 2: Add to Environment

Add to `.env.local`:
```env
XAI_API_KEY=xai-xxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 3: Understanding Costs

**Model**: grok-beta
- Input: $0.20 per 1M tokens
- Output: $0.50 per 1M tokens

**Example Usage**:
- Average question: ~100 input tokens
- Average answer: ~500 output tokens
- **Cost per chat**: ~$0.001 (0.1 cents)

**Monthly Estimate** (1000 users, 10 chats/day each):
- Total chats: 300,000
- Total cost: ~$300/month

**Cost Optimization**:
- Set `max_tokens: 1500` (we already do this)
- Cache common responses (future feature)
- Monitor usage in xAI dashboard

### Step 4: Test the API

Create a test file to verify:

```javascript
// test-grok.js
const testGrok = async () => {
  const response = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.XAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'grok-beta',
      messages: [
        { role: 'user', content: 'What is dharma?' }
      ]
    })
  })
  const data = await response.json()
  console.log(data)
}

testGrok()
```

---

## Razorpay Integration

### Step 1: Create Account

1. Go to https://razorpay.com
2. Click **"Sign Up"**
3. Fill in business details:
   - Business name: OmVani
   - Business type: Individual/Startup
   - Website: (can update later)
4. Complete KYC (for live keys, not needed for test)

### Step 2: Get Test Keys

1. Go to **Settings** → **API Keys**
2. Click **"Generate Test Key"**
3. You'll get:
   - Key ID: `rzp_test_xxxxx`
   - Key Secret: `xxxxx`

Add to `.env.local`:
```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
```

### Step 3: Test Payment Flow

**Test Cards**:
```
Successful Payment:
Card: 4111 1111 1111 1111
CVV: 123
Expiry: Any future date
Name: Any name

Failed Payment:
Card: 4000 0000 0000 0002

OTP for UPI test: 123456
```

### Step 4: Setup Webhooks (Optional)

For automated subscription renewals:

1. Go to **Settings** → **Webhooks**
2. Add webhook URL: `https://your-domain.com/api/webhooks/razorpay`
3. Select events:
   - `payment.captured`
   - `payment.failed`
   - `subscription.charged`
4. Note the webhook secret (for signature verification)

### Step 5: Live Keys (For Production)

1. Complete KYC verification
2. Wait for approval (1-3 days)
3. Go to **Settings** → **API Keys**
4. Switch to **"Live Mode"**
5. Generate live keys
6. Update environment variables in Vercel

---

## Testing Locally

### Step 1: Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

### Step 2: Test User Flow

**Sign Up**:
1. Click "Start Free Trial"
2. Fill in form (age must be 14+)
3. Check age confirmation
4. Submit
5. ✅ Should redirect to dashboard

**AI Chat**:
1. Type: "What is dharma?"
2. ✅ Should get response from Grok
3. ✅ Should see Sanskrit shloka
4. ✅ Should see disclaimer
5. Try voice input (click mic)
6. ✅ Should transcribe speech

**Subscription**:
1. Go to Subscription page
2. Click "Subscribe Now" on Pro plan
3. Razorpay modal should open
4. Use test card: 4111 1111 1111 1111
5. Complete payment
6. ✅ Should activate subscription

**Check Trial Expiry**:
1. In Supabase, manually set trial_end_date to past:
```sql
UPDATE users 
SET trial_end_date = NOW() - INTERVAL '1 day'
WHERE email = 'your-test-email@example.com';
```
2. Refresh dashboard
3. ✅ Should show "Trial Expired"

### Step 3: Test Mobile Responsiveness

1. Open Chrome DevTools (F12)
2. Click device toolbar (Ctrl+Shift+M)
3. Test on:
   - iPhone 12 Pro
   - iPad
   - Samsung Galaxy S21
4. ✅ All pages should look good

---

## Production Deployment

### Step 1: Prepare for Production

**Code Review**:
- [ ] Remove console.logs
- [ ] Check all error handling
- [ ] Verify all environment variables
- [ ] Test all features

**Security Checks**:
- [ ] All API keys in environment variables
- [ ] No hardcoded secrets
- [ ] HTTPS only in production
- [ ] Rate limiting on API routes (optional)

### Step 2: Deploy to Vercel

**Via Git**:

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "OmVani - Production ready with full integrations"

# Create GitHub repo and push
git remote add origin https://github.com/yourusername/omvani.git
git branch -M main
git push -u origin main
```

**In Vercel**:

1. Go to https://vercel.com
2. Click **"Import Project"**
3. Connect GitHub account
4. Select `omvani` repository
5. Framework Preset: Next.js (auto-detected)
6. **Don't deploy yet!** Click "Environment Variables"

### Step 3: Add Environment Variables

In Vercel, add these one by one:

```
Name: NEXT_PUBLIC_SUPABASE_URL
Value: https://xxxxx.supabase.co

Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGc...

Name: SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGc...

Name: NEXT_PUBLIC_RAZORPAY_KEY_ID
Value: rzp_test_xxxxx (or rzp_live_xxxxx for production)

Name: RAZORPAY_KEY_SECRET
Value: xxxxx

Name: XAI_API_KEY
Value: xai-xxxxx

Name: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY (optional)
Value: AIza...

Name: NEXT_PUBLIC_APP_URL
Value: https://omvani.vercel.app (or your custom domain)
```

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes
3. ✅ Your app is live!

### Step 5: Custom Domain (Optional)

1. Buy domain (Namecheap, GoDaddy, etc.)
2. In Vercel, go to **Domains**
3. Add your domain
4. Update DNS records (Vercel provides instructions)
5. Wait for DNS propagation (1-48 hours)

---

## Post-Launch

### Step 1: Monitor Usage

**xAI Dashboard**:
- Check daily token usage
- Monitor costs
- Watch for errors

**Supabase Dashboard**:
- Monitor database size
- Check query performance
- Review user signups

**Razorpay Dashboard**:
- Track payments
- Monitor success rate
- Check for failed transactions

### Step 2: Switch to Live Keys

When ready for real payments:

1. Complete Razorpay KYC
2. Get live API keys
3. Update environment variables in Vercel
4. Test with real card (small amount)
5. Update website to use live keys

### Step 3: Add Bhajans

**Upload Audio Files**:

1. Go to Supabase Storage
2. Upload MP3 files to `bhajans` bucket
3. Get public URLs
4. Update database:

```sql
UPDATE bhajans 
SET audio_url = 'https://xxxxx.supabase.co/storage/v1/object/public/bhajans/om-jai-jagdish.mp3'
WHERE title = 'Om Jai Jagdish Hare';
```

### Step 4: Marketing & Growth

- [ ] Add Google Analytics
- [ ] Set up email marketing (Mailchimp)
- [ ] Create social media accounts
- [ ] Get user feedback
- [ ] Iterate and improve

### Step 5: Ongoing Maintenance

**Weekly**:
- Check error logs
- Monitor API costs
- Review user feedback

**Monthly**:
- Update dependencies
- Review security
- Analyze usage patterns
- Plan new features

---

## Troubleshooting

### Common Issues

**"Module not found" errors**:
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build fails on Vercel**:
- Check environment variables are set
- Ensure Node.js version is 18+
- Check build logs for specific errors

**API rate limits**:
- Implement caching
- Add rate limiting middleware
- Optimize API calls

**High costs**:
- Monitor xAI usage dashboard
- Implement response caching
- Set max_tokens limit
- Consider response streaming

---

## Support

Need help?
- **Code Issues**: Check GitHub Issues
- **API Issues**: Check xAI/Razorpay/Supabase status pages
- **Questions**: support@omvani.com

---

**Setup complete! 🎉 Jai Shri Ram! 🙏**

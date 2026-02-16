# ✅ OmVani Deployment Checklist

Use this checklist before launching to production.

---

## Pre-Deployment

### Code Review
- [ ] All features tested locally
- [ ] No console.logs in production code
- [ ] Error handling on all API routes
- [ ] Loading states on all async operations
- [ ] Mobile responsiveness verified
- [ ] Voice input tested (Chrome, Safari)
- [ ] All forms have validation

### Security
- [ ] All API keys in environment variables
- [ ] No hardcoded secrets in code
- [ ] `.env.local` in `.gitignore`
- [ ] HTTPS enforced in production
- [ ] Row Level Security enabled on all tables
- [ ] Payment signature verification working
- [ ] Age gate at signup (14+)

### Database
- [ ] All tables created successfully
- [ ] Sample data added (bhajans, temples)
- [ ] Subscription plans inserted
- [ ] RLS policies tested
- [ ] Backup strategy in place

### APIs
- [ ] xAI Grok API tested
- [ ] Razorpay test payments working
- [ ] Error responses handled gracefully
- [ ] Rate limits considered (if needed)

---

## Deployment to Vercel

### Before Deploy
- [ ] Code pushed to GitHub
- [ ] `.gitignore` configured correctly
- [ ] `package.json` dependencies updated
- [ ] Build tested locally (`npm run build`)

### Vercel Setup
- [ ] Project imported from GitHub
- [ ] Environment variables added:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `XAI_API_KEY`
  - [ ] `NEXT_PUBLIC_RAZORPAY_KEY_ID`
  - [ ] `RAZORPAY_KEY_SECRET`
  - [ ] `NEXT_PUBLIC_APP_URL`
- [ ] Build settings verified (Next.js auto-detected)
- [ ] Node.js version 18+ selected

### Post-Deploy
- [ ] Deployment successful (green checkmark)
- [ ] Preview URL working
- [ ] All pages load correctly
- [ ] No console errors in browser

---

## Production Testing

### Authentication Flow
- [ ] Sign up with new email works
- [ ] Age gate prevents <14 signup
- [ ] Email confirmation received (if enabled)
- [ ] Login with credentials works
- [ ] Logout works
- [ ] Password reset works (if implemented)

### AI Chat
- [ ] Can send messages
- [ ] Receives responses from Grok
- [ ] Scripture references displayed
- [ ] Disclaimer shown on every response
- [ ] Voice input works (requires HTTPS)
- [ ] Language switch (English/Hindi) works
- [ ] Chat history saved

### Subscription
- [ ] Trial status shown correctly
- [ ] Trial days remaining calculated
- [ ] Can initiate subscription
- [ ] Razorpay checkout loads
- [ ] **IMPORTANT**: Test with real card (small amount)
- [ ] Payment success updates database
- [ ] Subscription activated correctly
- [ ] Trial → Paid transition works

### Other Features
- [ ] Bhajans page loads
- [ ] Temple locator works
- [ ] Geolocation permission requested
- [ ] Image search page functional
- [ ] All navigation links work

---

## Go Live

### Switch to Live Keys

#### Razorpay
1. Complete KYC in Razorpay dashboard
2. Wait for approval
3. Get live keys:
   - `rzp_live_xxxxx`
   - Secret key
4. Update in Vercel environment variables
5. Redeploy (triggers new build)

#### Test Live Payment
- [ ] Use real card with small amount (₹1)
- [ ] Verify payment in Razorpay dashboard
- [ ] Check subscription activated in database
- [ ] Refund test payment (optional)

### Custom Domain (Optional)
- [ ] Domain purchased
- [ ] DNS records configured
- [ ] SSL certificate active
- [ ] Domain verified in Vercel
- [ ] Updated `NEXT_PUBLIC_APP_URL`

---

## Post-Launch

### Monitoring Setup
- [ ] Google Analytics added (optional)
- [ ] Sentry for error tracking (optional)
- [ ] Uptime monitoring (UptimeRobot)
- [ ] xAI usage dashboard bookmarked
- [ ] Razorpay dashboard bookmarked
- [ ] Supabase dashboard bookmarked

### Documentation
- [ ] README.md up to date
- [ ] API documentation complete
- [ ] Setup guide finalized
- [ ] Support email configured

### Content
- [ ] Add real bhajan MP3 files
- [ ] Update temple database with real data
- [ ] Add more temples (use Google Places API)
- [ ] Test audio playback

### Legal & Compliance
- [ ] Privacy Policy page
- [ ] Terms of Service page
- [ ] Disclaimer prominent
- [ ] Age restriction clear
- [ ] Contact information visible

---

## Week 1 After Launch

### Daily Checks
- [ ] Monitor error logs (Vercel dashboard)
- [ ] Check xAI usage and costs
- [ ] Review Razorpay transactions
- [ ] Check Supabase database size
- [ ] Respond to user feedback

### Performance
- [ ] Check page load times
- [ ] Monitor API response times
- [ ] Review mobile experience
- [ ] Check bounce rate (if analytics enabled)

### User Feedback
- [ ] Collect initial user reactions
- [ ] Note common questions/issues
- [ ] Plan improvements
- [ ] Update FAQ if needed

---

## Ongoing Maintenance

### Weekly
- [ ] Review logs for errors
- [ ] Check API costs vs budget
- [ ] Backup database (Supabase automatic)
- [ ] Review user signups
- [ ] Check subscription conversions

### Monthly
- [ ] Update dependencies (`npm update`)
- [ ] Review security
- [ ] Analyze usage patterns
- [ ] Plan new features
- [ ] Financial review (costs vs revenue)

### Quarterly
- [ ] Major feature additions
- [ ] Performance optimization
- [ ] UX improvements based on data
- [ ] Marketing campaigns

---

## Emergency Procedures

### Site Down
1. Check Vercel status
2. Check Supabase status
3. Check recent deployments
4. Roll back if needed (Vercel dashboard)
5. Check error logs

### API Issues
1. Check xAI status page
2. Check Razorpay status
3. Review recent API changes
4. Check rate limits
5. Contact support if needed

### Security Incident
1. Rotate all API keys immediately
2. Check database for unusual activity
3. Review access logs
4. Notify users if data affected
5. Update security measures

---

## Success Metrics

### Technical
- [ ] 99.9% uptime
- [ ] <2s page load time
- [ ] <500ms API response time
- [ ] 0 critical errors

### Business
- [ ] User signups per day
- [ ] Trial → Paid conversion rate
- [ ] Monthly recurring revenue
- [ ] User retention rate
- [ ] Net Promoter Score (NPS)

---

## Contact Information

**Support Email**: support@omvani.com  
**Technical Issues**: dev@omvani.com  
**Billing**: billing@omvani.com

---

**Deployment Complete! 🚀**

**May Lord Ganesha remove all obstacles!**  
**Jai Shri Ram! 🙏**

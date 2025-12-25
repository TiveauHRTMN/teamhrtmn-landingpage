# 📧 Brevo Newsletter Integration - Setup Guide

## ✅ What's Been Done

Your newsletter form is now connected to Brevo! Here's what was added:

### 1. Netlify Function (`netlify/functions/subscribe.js`)
- Serverless function that handles newsletter subscriptions
- Securely connects to Brevo API
- Validates emails and handles errors

### 2. Updated Form Handler (`index.html`)
- Form now calls the Netlify Function
- Shows loading state while subscribing
- Displays success/error messages
- Your beautiful design stays the same! ✨

---

## 🔐 IMPORTANT: Add API Key to Netlify

**You MUST do this for the newsletter to work:**

### Step 1: Go to Netlify
1. Open https://app.netlify.com/sites/friendly-gaufre-1300c4/settings/deploys
2. Scroll down to **"Environment variables"**
3. Click **"Add a variable"** or **"Edit variables"**

### Step 2: Add Your Brevo API Key
- **Key:** `BREVO_API_KEY`
- **Value:** `[YOUR_BREVO_API_KEY_HERE]` (Get this from Brevo → Settings → API Keys)
- Click **"Save"**

⚠️ **CRITICAL:** Without this step, the newsletter won't work!

---

## 📋 Brevo List ID (Optional)

The function is set to use **List ID: 2** (Brevo's default).

**To check/change your list ID:**
1. Go to Brevo → **Contacts** → **Lists**
2. Click on your list
3. Look at the URL: `https://app.brevo.com/contact/list/id/X` ← X is your list ID
4. If it's not 2, update line 32 in `netlify/functions/subscribe.js`:
   ```javascript
   listIds: [YOUR_LIST_ID], // Change this number
   ```

---

## 🚀 Deploy to Netlify

### Option 1: Drag & Drop (Easiest)
1. Go to https://app.netlify.com/sites/friendly-gaufre-1300c4/deploys
2. Drag the entire `hrtmn-landing` folder to the deploy area
3. Wait 30-60 seconds
4. Done! ✅

### Option 2: Netlify CLI
```bash
cd C:\Users\rwnhr\.gemini\antigravity\scratch\hrtmn-landing
netlify deploy --prod
```

---

## ✅ Test Your Newsletter

After deploying:

1. Go to https://teamhrtmn.nl (or friendly-gaufre-1300c4.netlify.app)
2. Scroll to "🔥 Join the Movement"
3. Enter your email
4. Click "I'm In! 🚀"
5. You should see: "🔥 Welcome to the familia! Check your inbox."

**Check in Brevo:**
1. Go to Brevo → **Contacts** → **All contacts**
2. Your test email should appear!

---

## 🐛 Troubleshooting

### "Connection error" message
- ❌ API key not added to Netlify environment variables
- ✅ Add the key (see Step 1 above)

### "Failed to subscribe" message
- ❌ Wrong List ID in the function
- ✅ Check your list ID in Brevo and update the function

### Email not appearing in Brevo
- ❌ API key is incorrect
- ✅ Generate a new API key in Brevo and update Netlify

---

## 📊 What Happens When Someone Subscribes

1. Visitor enters email on teamhrtmn.nl
2. Form calls Netlify Function
3. Function validates email
4. Function sends to Brevo API
5. Brevo adds contact to your list
6. Success message shows on website
7. You can now send newsletters from Brevo!

---

## 🎯 Next Steps

### 1. Create Welcome Email (Optional)
In Brevo:
- Go to **Automation** → **Create a workflow**
- Trigger: "Contact added to list"
- Action: Send welcome email
- Design your email template

### 2. Create Newsletter Template
In Brevo:
- Go to **Campaigns** → **Create a campaign**
- Choose **Email campaign**
- Design your monthly newsletter
- Save as template for reuse

### 3. Schedule First Newsletter (January 2025)
- Upgrade to Brevo Starter (€7/month) to remove watermark
- Use your saved template
- Send to all contacts in your list

---

## 📧 Email Addresses Setup

**Sending (Brevo):**
- `news@teamhrtmn.nl` - For sending newsletters

**Receiving (MijnDomein):**
- `info@teamhrtmn.nl` - General inquiries
- `rowano@teamhrtmn.nl` - Personal

**Reply-To:**
Set in Brevo campaign settings to `info@teamhrtmn.nl` so replies come to your inbox!

---

## ✨ You're All Set!

Your newsletter system is ready to go. Just:
1. ✅ Add API key to Netlify
2. ✅ Deploy the updated site
3. ✅ Test the form
4. ✅ Start collecting subscribers!

From January 2025, upgrade to Brevo Starter (€7/month) for professional, watermark-free newsletters! 🚀

---

Created: 2025-12-23
Version: 1.0 - Brevo Integration Complete

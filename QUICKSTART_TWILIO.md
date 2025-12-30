# Quick Start - Real Twilio Integration

## 🚀 Get Started in 5 Minutes

### Step 1: Start the App
```bash
pnpm dev
```
Open `http://localhost:3000`

### Step 2: Login
- Email: `admin@textflow.com`
- Password: Anything (demo mode)

### Step 3: Get Twilio Credentials

Go to https://console.twilio.com

1. Sign in (create free account if needed)
2. Click **Account** → **General Settings**
3. Copy **Account SID** (looks like: `ACxxxxxxxxxxxxxxxx`)
4. Copy **Auth Token** (click eye icon to reveal)

### Step 4: Connect Twilio

1. Click **Settings** in sidebar
2. Scroll to "Twilio Configuration"
3. Paste **Account SID**
4. Paste **Auth Token**
5. Click **Connect Twilio**

**✅ You should see green "Connected" badge!**

### Step 5: Try Features

#### Buy a Real Phone Number
1. Click **Buy Numbers** in sidebar
2. Select country (US, UK, AU, Canada)
3. Browse available numbers
4. Click **Buy Now** on any number
5. ✅ Number purchased from real Twilio account!

#### Check Your Balance
1. Click **Wallet** in sidebar
2. See your real Twilio account balance
3. See all usage charges
4. Data refreshes every 10 seconds

#### View Dashboard
1. Click **Dashboard** in sidebar
2. See Twilio connection status ✓
3. See real account balance
4. See contact count
5. See team members

## 🎯 What's Real Now

| Feature | Before | After |
|---------|--------|-------|
| Buy Numbers | Fake mock list | Real numbers from Twilio |
| Account Balance | Fake $15.00 | Real Twilio balance |
| Transactions | Fake data | Real Twilio usage |
| Settings | Non-functional form | Real credential management |
| Dashboard | Random mock data | Live real data |

## 🔧 Troubleshooting

### "Invalid Twilio credentials"
- Check Account SID is correct
- Check Auth Token is correct
- Go to https://console.twilio.com to verify
- Try again

### "Connect Twilio" button not working
- Make sure you're logged in
- Refresh page
- Check browser console for errors

### "No numbers available"
- Try different country
- Make sure Twilio account has balance
- Contact Twilio support

### Balance shows $0
- Check connection (green badge)
- Add funds to Twilio account
- Wait 5 minutes for sync
- Refresh page

## 📱 Test Checklist

- [ ] Successfully connect Twilio
- [ ] See green "Connected" badge
- [ ] View available numbers
- [ ] Purchase a number
- [ ] See balance in Wallet
- [ ] See usage transactions
- [ ] Dashboard shows connection status

## 💡 Pro Tips

1. **Free Trial**: Twilio gives $15 free credit for new accounts
2. **Test First**: Buy a number in test mode before production
3. **Monitor Costs**: Check Wallet page regularly
4. **Set Alerts**: Use Twilio Console to set spending limits
5. **Support**: Visit https://support.twilio.com for help

## 🚀 Next Steps

After testing locally:

1. Push to GitHub
2. Deploy to Netlify
3. Users enter their Twilio credentials in Production
4. Everything works with their real Twilio account!

## 📚 Full Guides

- **TWILIO_SETUP.md** - Complete setup & features
- **CHANGES.md** - What changed in the code
- **DEPLOYMENT.md** - How to deploy

---

**Ready to go!** 🎉

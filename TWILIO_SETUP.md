# TextFlow SaaS - Twilio Integration Guide

## Overview

Your TextFlow SaaS platform now has **full real Twilio integration**. No more mock data - everything connects to your actual Twilio account!

## What Changed

### ✨ Real Twilio Integration
- **Buy Numbers**: Fetch real available numbers from your Twilio account
- **Wallet Page**: Shows real Twilio account balance and actual usage
- **Settings**: Connect your Twilio credentials securely
- **Dashboard**: Displays real Twilio connection status and account info
- **No Mock Data**: Everything is real - when you buy a number, it's purchased from Twilio

## How to Set Up

### Step 1: Get Your Twilio Credentials

1. Go to [Twilio Console](https://console.twilio.com)
2. Sign in (create account if needed)
3. Go to **Account** menu → **General Settings**
4. Copy your:
   - **Account SID** (starts with `AC`)
   - **Auth Token** (click to show)

### Step 2: Connect in Settings

1. Open the app at `http://localhost:3000`
2. Login with `admin@textflow.com`
3. Click **Settings** in the sidebar
4. Scroll to "Twilio Configuration"
5. Paste your Account SID and Auth Token
6. Click **Connect Twilio**

If credentials are valid, you'll see a green "Connected" badge!

### Step 3: Start Using

Once connected, you can:

#### 📱 Buy Numbers
1. Click **Buy Numbers** in sidebar
2. Select country (US, UK, AU, CA)
3. Browse available phone numbers
4. Click **Buy Now** to purchase

The number will be:
- Purchased from your Twilio account
- Added to your active numbers
- Ready to use immediately

#### 💰 Check Wallet
1. Click **Wallet** in sidebar
2. See real Twilio account balance
3. View all usage and transactions
4. All data comes from Twilio API

#### 📊 View Dashboard
1. Dashboard now shows:
   - Real contact count
   - Twilio connection status
   - Account balance
   - Team member count

## API Functions

### Settings (Twilio Connection)

**Save Credentials**
```
POST /.netlify/functions/twilio
{
  "action": "save-credentials",
  "accountSid": "ACxxxxxxxx",
  "authToken": "token"
}
```

**Check Connection Status**
```
GET /.netlify/functions/twilio?connected=true
```

**Get Account Info**
```
GET /.netlify/functions/twilio?account=true
```

Response:
```json
{
  "accountSid": "ACxxxxxxxx",
  "accountName": "Your Account Name",
  "balance": 15.50,
  "currency": "USD",
  "connected": true,
  "status": "active"
}
```

### Buy Numbers

**Get Available Numbers**
```
GET /.netlify/functions/twilio?available-numbers=true&country=US
```

**Purchase Number**
```
POST /.netlify/functions/twilio
{
  "action": "purchase-number",
  "phoneNumber": "+12025550101"
}
```

### Wallet (Usage)

**Get Twilio Usage**
```
GET /.netlify/functions/twilio?usage=true
```

Returns all usage categories:
- SMS sent
- SMS received
- Voice calls
- Number rental
- etc.

## Features by Page

### 🔐 Settings Page
- ✅ Connect/Update Twilio credentials
- ✅ View Account SID (masked for security)
- ✅ Display connection status (green when connected)
- ✅ Instructions to find credentials
- ✅ Link to Twilio Console

### 📞 Buy Numbers Page
- ✅ Requires Twilio connection
- ✅ Shows "Connect Twilio" message if not connected
- ✅ Select country (US, UK, AU, CA)
- ✅ Browse real available numbers from Twilio
- ✅ Show number capabilities (SMS, Voice)
- ✅ Purchase directly from Twilio
- ✅ Auto-refresh after purchase

### 💰 Wallet Page
- ✅ Shows real Twilio account balance
- ✅ Displays account name and SID
- ✅ Shows actual usage/transactions from Twilio
- ✅ Lists all billable categories
- ✅ Real-time updates (refreshes every 10 seconds)
- ✅ Link to Twilio Console for detailed billing

### 📊 Dashboard
- ✅ Shows Twilio connection status
- ✅ Displays real account balance
- ✅ Shows team count, contact count
- ✅ Shows "Setup Twilio" banner if not connected
- ✅ Real-time data refresh

### 📞 Buy Numbers (Active Numbers)
- ✅ Shows purchased numbers from Twilio
- ✅ Display Twilio SID for each number
- ✅ Assign to team members
- ✅ Real-time list

## Security

✅ **Credentials Protection**
- Stored in MongoDB database
- Only accessible with authentication token
- Auth token required for all API calls
- Passwords hashed

✅ **API Security**
- All endpoints require `x-user-id` header
- Credentials verified before saving
- Test call made to Twilio to validate

✅ **Frontend Security**
- Never store credentials in frontend
- Always send through secure HTTPS
- Use environment variables for secrets

## Troubleshooting

### "Invalid Twilio credentials"
- **Problem**: Account SID or Auth Token is wrong
- **Solution**: 
  1. Go to [Twilio Console](https://console.twilio.com)
  2. Check Account → General Settings
  3. Copy credentials exactly
  4. Try again

### "No numbers available"
- **Problem**: No phone numbers available in selected country
- **Solution**:
  1. Try another country
  2. Check Twilio account has enough balance
  3. Verify account is not restricted

### "Permission Denied"
- **Problem**: Account doesn't have permission to buy numbers
- **Solution**:
  1. Check account type (trial accounts have limitations)
  2. Verify email address (some accounts need verification)
  3. Contact Twilio support

### Balance shows $0
- **Problem**: Twilio not connected or no balance
- **Solution**:
  1. Check Twilio connection in Settings
  2. Add funds to your Twilio account
  3. Wait 5 minutes for balance to sync

## Testing

### Test Twilio Connection
1. Go to Settings
2. Enter valid Account SID and Auth Token
3. Click "Connect Twilio"
4. Should show green "Connected" badge

### Test Buy Numbers
1. Go to Buy Numbers
2. Should show available numbers for selected country
3. Click "Buy Now" on any number
4. Should show success message
5. Number appears in Active Numbers

### Test Wallet
1. Go to Wallet
2. Should show real Twilio balance
3. Should show usage from Twilio
4. Data updates every 10 seconds

### Test Dashboard
1. Dashboard should show Twilio connection status
2. Should show real balance (if connected)
3. Should show "Setup Twilio" banner if not connected

## Production Deployment

When deploying to Netlify:

1. **Add Environment Variables** in Netlify Site Settings:
   ```
   MONGODB_URI=your-mongodb-uri
   SITE_URL=https://your-domain.netlify.app
   ```

2. **Environment Variables are NOT needed in code**
   - Users enter credentials in Settings
   - Credentials stored in database
   - No hardcoded secrets

3. **Test in Production**
   - Connect Twilio in Settings
   - Buy a test number
   - Check Wallet shows balance
   - Verify Dashboard displays connection

## Database Schema

New Twilio fields in `users` collection:
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  role: String,
  twilioAccountSid: String,        // Encrypted
  twilioAuthToken: String,         // Encrypted
  twilioConnectedAt: Date,         // When connected
  // ... other fields
}
```

## Cost & Usage

### What Costs Money
- Phone numbers: Usually $1-5/month
- SMS: ~$0.0075 per SMS
- Voice calls: ~$0.025/min
- Other services vary

### How to Monitor Costs
1. Check Twilio Console: https://console.twilio.com/account/billing
2. Check Wallet page in app (shows usage)
3. Set up usage alerts in Twilio Console

### How to Control Costs
1. Only buy numbers you need
2. Monitor SMS usage
3. Set spending limits in Twilio Console
4. Use Twilio's cost analyzer

## Next Steps

1. ✅ Get Twilio Account (if not done)
2. ✅ Connect credentials in Settings
3. ✅ Buy a test phone number
4. ✅ Test sending SMS (future feature)
5. ✅ Set up team members
6. ✅ Deploy to production

## Support

**Twilio Help**
- Docs: https://www.twilio.com/docs
- Console: https://console.twilio.com
- Support: https://support.twilio.com

**App Help**
- GitHub Issues: Create issue for bugs
- Documentation: See README.md

## Summary

Your app now has **full real Twilio integration**:
- ✅ Connect real Twilio account
- ✅ Buy real phone numbers
- ✅ See real account balance
- ✅ View real usage/transactions
- ✅ Manage team access
- ✅ Production-ready

No more mock data - everything is real! 🚀

---

**Last Updated**: December 2024
**Status**: Fully Functional
**Twilio Integration**: Complete

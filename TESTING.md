# TextFlow SaaS - Testing Guide

## Getting Started

1. **Start development server**:
   ```bash
   pnpm dev
   ```

2. **Open in browser**: http://localhost:3000

3. **Default login credentials**:
   - Email: `admin@textflow.com`
   - Password: Any password (demo mode)

## Test Scenarios

### 1. Authentication

**Test Login**
- [ ] Click "Login" button on landing page
- [ ] Enter `admin@textflow.com` as email
- [ ] Enter any password
- [ ] Should redirect to Dashboard

**Test Sign Up**
- [ ] Click "Sign Up" tab on auth form
- [ ] Enter name: "Test User"
- [ ] Enter email: `test@example.com`
- [ ] Click "Create Admin Account"
- [ ] Should create new account and redirect to Dashboard

**Test Logout**
- [ ] Click user avatar in top right
- [ ] Click "Log Out" button
- [ ] Should return to landing page

### 2. Dashboard

After login, you should see:
- [ ] Dashboard Overview heading
- [ ] 4 stat cards: Total Messages, Active Contacts, Total Revenue, Team Efficiency
- [ ] Message Analytics chart showing 7-day data
- [ ] Team Activity showing 3 team members

**Test interactions**:
- [ ] Stat cards show correct data
- [ ] Chart displays message trends
- [ ] Team members list is populated

### 3. Conversations (Messaging)

**Access**: Click "Conversation" in sidebar

**Test Contact Creation**
- [ ] Click "+" button in Chats header
- [ ] Enter phone number: `+1234567890`
- [ ] Enter name: "John Doe"
- [ ] Click "Save Contact"
- [ ] Contact appears in list

**Test Messaging**
- [ ] Click on a contact to open conversation
- [ ] Type a message in input field
- [ ] Click send button
- [ ] Message appears as "outbound" (right side, blue)
- [ ] After ~2 seconds, auto-reply appears (left side, white)

**Test Contact Management**
- [ ] Hover over contact in list
- [ ] Click "..." menu button
- [ ] Options: pin, sales folder, general folder, rename, delete
- [ ] Test each action

**Test Search**
- [ ] Type contact name or phone in search box
- [ ] List filters in real-time
- [ ] Clear search to show all again

**Test Folder Tabs**
- [ ] Click "All Chats" tab (shows all contacts)
- [ ] Click "Sales" tab (filters to sales folder only)
- [ ] Move contacts between folders

### 4. Buy Numbers

**Access**: Click "Buy Numbers" in sidebar (Admin only)

**Test Number Purchase**
- [ ] See list of available numbers
- [ ] Each shows: region, friendly name, cost, buy button
- [ ] Click "Buy Now" on a number
- [ ] Should show success message
- [ ] Number balance should decrease (if visible)
- [ ] Number should no longer appear in available list

**Test with Low Balance**
- [ ] If wallet has insufficient funds
- [ ] Attempt to buy expensive number
- [ ] Should show error message

### 5. Active Numbers

**Access**: Click "Active Numbers" in sidebar (Admin only)

**Prerequisites**: Must own at least one number (from Buy Numbers)

**Test Number Management**
- [ ] See table of purchased numbers
- [ ] Each row shows: phone number, region, monthly cost, assignment, actions
- [ ] Dropdown shows team members or "Unassigned (Admin)"
- [ ] Select a team member to assign number
- [ ] Selection should save automatically

**Test Unassignment**
- [ ] Select "Unassigned (Admin)" from dropdown
- [ ] Number should be unassigned

### 6. Team Management

**Access**: Click "Team" in sidebar (Admin only)

**Test Add Team Member**
- [ ] On right side, enter name: "Sarah Smith"
- [ ] Enter email: `sarah@company.com`
- [ ] Default password shown: "Member123!"
- [ ] Click "Create Account"
- [ ] New team member card appears below

**Test Team Member Display**
- [ ] Each team member shows avatar, name, email
- [ ] Shows "Member" badge
- [ ] Shows "Remove" button

**Test Delete Team Member**
- [ ] Click "Remove" on a team member card
- [ ] Confirm dialog appears
- [ ] Confirm deletion
- [ ] Team member removed from list

### 7. Wallet & Billing

**Access**: Click "Wallet" in sidebar (Admin only)

**Test Balance Display**
- [ ] Shows "Available Balance" card with current amount
- [ ] Default new account: $15.00

**Test Add Funds**
- [ ] Click "Add Funds (+$50)" button
- [ ] Success message appears
- [ ] Balance increases by $50.00

**Test Transaction History**
- [ ] Transaction table shows all operations
- [ ] Columns: Date, Description, Type, Amount, Status
- [ ] Amounts show + for deposits, - for purchases
- [ ] Status shows "Completed"

**Test Wallet Impact**
- [ ] Buy a number in "Buy Numbers" section
- [ ] Check wallet balance decreases
- [ ] Transaction appears in history

### 8. Settings

**Access**: Click "Settings" in sidebar

**Test Profile Section**
- [ ] Avatar displays correctly
- [ ] Name field shows current name
- [ ] Email field is disabled
- [ ] "Change Avatar" button visible

**Test Twilio Configuration** (Admin only)
- [ ] Shows account SID field
- [ ] Shows auth token field (masked)
- [ ] Info message about encryption
- [ ] "Save Credentials" button visible

### 9. Navigation

**Test Sidebar Navigation**
- [ ] All menu items visible and clickable
- [ ] Active page highlighted
- [ ] Icons display correctly
- [ ] Admin-only items hidden for members

**Test Top Navbar**
- [ ] Page title displays correctly
- [ ] "Select Line" dropdown shows available numbers
- [ ] Notification bell visible
- [ ] User info shows name and role
- [ ] User avatar displays

### 10. Mobile Responsiveness

**Test on Mobile/Tablet**
- [ ] Sidebar collapses on small screens
- [ ] Navigation becomes hamburger menu
- [ ] Content area adjusts properly
- [ ] Forms remain usable
- [ ] Conversation list shows correctly

## Data Integrity Tests

**Test Data Persistence**
- [ ] Create contact A
- [ ] Navigate to different page
- [ ] Return to Conversations
- [ ] Contact A still visible
- [ ] Message history preserved

**Test Team-Contact Isolation**
- [ ] Create contact as Admin
- [ ] Add team member
- [ ] Assign contact only visible to admin
- [ ] Team member has own separate contacts

## Error Handling Tests

**Test Network Error Handling**
- [ ] Close browser DevTools network
- [ ] Attempt API call
- [ ] Should show error message
- [ ] App remains functional
- [ ] Can retry operation

**Test Validation**
- [ ] Try creating contact without phone number
- [ ] Should show validation error
- [ ] Form prevents submission

**Test Authentication Errors**
- [ ] Manually clear token from localStorage
- [ ] Reload page
- [ ] Should redirect to login

## Performance Tests

**Test Load Time**
- [ ] Initial page load: < 3 seconds
- [ ] Dashboard renders: < 1 second
- [ ] Chart animates smoothly
- [ ] Message scrolling is smooth

**Test Data Loading**
- [ ] Contact list loads immediately
- [ ] Messages load without lag
- [ ] Number list populates
- [ ] Transaction history displays

## Browser Compatibility

Test in:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## Checklist for Release

- [ ] All login/signup flows work
- [ ] All CRUD operations functional
- [ ] Error messages display properly
- [ ] Mobile responsive
- [ ] Performance acceptable
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Environment variables set correctly
- [ ] API client switching works (mock vs real)
- [ ] Database seeding complete

## Test Accounts

### Default Admin
- Email: `admin@textflow.com`
- Password: Any (demo mode)
- Wallet: $15.00
- Team: 0 members
- Numbers: 0 purchased

### Test Member (create your own)
- Email: `test-member@example.com`
- Password: `Member123!`
- Role: Member
- Permissions: View assigned numbers, send messages

## Troubleshooting Tests

**Messages not auto-replying?**
- Check browser console for errors
- Wait 2-3 seconds after sending
- Refresh page if stuck

**Numbers not showing in dropdown?**
- Ensure number was purchased
- Refresh Active Numbers page
- Check wallet balance

**Team member not showing?**
- Verify email entered correctly
- Refresh Team page
- Check in browser DevTools

**Styles looking broken?**
- Clear browser cache (Ctrl+Shift+Del)
- Rebuild: `pnpm build`
- Check Tailwind CSS config

## Success Criteria

✅ **All tests should pass**:
1. Authentication works
2. All pages load without errors
3. All buttons are functional
4. Data persists correctly
5. Mobile responsive
6. Performance acceptable
7. Error handling works
8. UI matches design

---

**Last Updated**: December 2024
**Test Environment**: Local development with mock API
**Target**: Production ready for Netlify deployment

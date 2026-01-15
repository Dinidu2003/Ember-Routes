# Quick Start - Email Setup for Contact Form

## What Was Implemented

Your contact form now sends emails to:
1. **Company Email**: shenal@emberroutes.com (receives customer inquiries)
2. **Customer Email**: Sends confirmation to the customer

## What You Need to Do

### 1. Create EmailJS Account (5 minutes)
- Go to: https://www.emailjs.com/
- Sign up (free account gives 200 emails/month)
- Verify your email

### 2. Connect PrivateEmail.com
In EmailJS dashboard:
- **Email Services** → **Add New Service** → **Custom SMTP Server**
- Fill in:
  ```
  SMTP Server: mail.privateemail.com
  Port: 465 (SSL)
  Username: shenal@emberroutes.com
  Password: [Your PrivateEmail password]
  ```
- **Save the Service ID** (looks like: `service_abc1234`)

### 3. Create 2 Email Templates

**Template 1 - To Company:**
- Name: "Contact Form - Company"
- To: shenal@emberroutes.com
- Subject: `New Contact Form Submission - {{subject}}`
- Body: Use the template from EMAILJS_SETUP_GUIDE.md
- **Save the Template ID** (e.g., `template_company123`)

**Template 2 - To Customer:**
- Name: "Contact Form - Confirmation"
- To: {{to_email}}
- Subject: `Thank you for contacting Ember Routes!`
- Body: Use the template from EMAILJS_SETUP_GUIDE.md
- **Save the Template ID** (e.g., `template_customer456`)

### 4. Get Public Key
- **Account** → **General** → Copy **Public Key**

### 5. Update Configuration
Open: `src/utils/emailService.js`

Replace these lines:
```javascript
const EMAILJS_CONFIG = {
  serviceId: 'YOUR_SERVICE_ID',           // ← Paste Service ID here
  templateIdToCompany: 'YOUR_COMPANY_TEMPLATE_ID',    // ← Paste Template 1 ID
  templateIdToCustomer: 'YOUR_CUSTOMER_TEMPLATE_ID',  // ← Paste Template 2 ID
  publicKey: 'YOUR_PUBLIC_KEY'            // ← Paste Public Key here
};
```

### 6. Test It
```bash
npm start
```
- Go to Contact page
- Fill and submit the form
- Check both emails arrive!

## Files Modified

✅ `src/utils/emailService.js` - Email sending logic
✅ `src/components/Contact/ContactDetails.jsx` - Form integration
✅ `package.json` - Added @emailjs/browser dependency

## Need Help?

See detailed guide: `EMAILJS_SETUP_GUIDE.md`

## Troubleshooting

**Emails not sending?**
- Check browser console for errors
- Verify all IDs are correct
- Test EmailJS service connection

**Still issues?**
- Temporarily use Gmail instead of PrivateEmail
- Check EMAILJS_SETUP_GUIDE.md for detailed troubleshooting

---

**Estimated setup time: 10-15 minutes** ⏱️

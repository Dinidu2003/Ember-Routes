# EmailJS Setup Guide for Ember Routes Contact Form

This guide will help you set up EmailJS to send emails from your contact form to both the company email (shenal@emberroutes.com) and the customer.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Connect Your Email Service

### Option A: Using PrivateEmail.com (Recommended for Business)

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Select **Custom SMTP Server**
4. Fill in your PrivateEmail.com SMTP settings:
   - **Service Name**: PrivateEmail - Ember Routes
   - **Service ID**: (will be auto-generated - copy this for later)
   - **SMTP Server**: mail.privateemail.com
   - **Port**: 465 (SSL) or 587 (TLS)
   - **Username**: shenal@emberroutes.com
   - **Password**: [Your PrivateEmail password]
   - **Secure**: Yes (SSL/TLS)
5. Click **Create Service**
6. Send a test email to verify the connection

### Option B: Using Gmail (Alternative)

If you prefer to use Gmail temporarily:
1. Select **Gmail** from the service list
2. Connect your Gmail account
3. Enable "Less secure app access" or use App Password

## Step 3: Create Email Templates

You need to create **TWO** email templates:

### Template 1: Email to Company (shenal@emberroutes.com)

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. **Template Name**: Contact Form - To Company
4. **Template ID**: (copy this for later - e.g., `template_company`)
5. Use this template content:

**Subject:**
```
New Contact Form Submission - {{subject}}
```

**Content:**
```html
<h2>New Contact Form Submission</h2>

<p><strong>From:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{from_phone}}</p>
<p><strong>Subject:</strong> {{subject}}</p>

<h3>Message:</h3>
<p>{{message}}</p>

<hr>
<p><em>This email was sent from the Ember Routes contact form.</em></p>
<p><em>Reply to: {{reply_to}}</em></p>
```

**Settings:**
- **To Email**: shenal@emberroutes.com (use variable: `{{to_email}}`)
- **From Name**: Ember Routes Website
- **Reply To**: {{reply_to}}

6. Click **Save**

### Template 2: Confirmation Email to Customer

1. Create another template
2. **Template Name**: Contact Form - Customer Confirmation
3. **Template ID**: (copy this for later - e.g., `template_customer`)
4. Use this template content:

**Subject:**
```
Thank you for contacting Ember Routes!
```

**Content:**
```html
<h2>Thank you for reaching out, {{to_name}}!</h2>

<p>We've received your message and our team will get back to you within 24 hours.</p>

<h3>Your Message Details:</h3>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Your Message:</strong></p>
<p>{{message}}</p>

<hr>

<h3>Contact Information:</h3>
<p><strong>Email:</strong> {{company_email}}</p>
<p><strong>Phone:</strong> {{company_phone}}</p>

<p>If you have any urgent inquiries, feel free to contact us directly.</p>

<p>Best regards,<br>
<strong>Ember Routes Team</strong></p>

<hr>
<p><em>This is an automated confirmation email. Please do not reply to this message.</em></p>
```

**Settings:**
- **To Email**: {{to_email}}
- **From Name**: Ember Routes
- **From Email**: shenal@emberroutes.com

5. Click **Save**

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (looks like: `YOUR_PUBLIC_KEY_HERE`)
3. Copy this for the next step

## Step 5: Update Configuration in Your Code

Open the file: `src/utils/emailService.js`

Replace the placeholder values with your actual EmailJS credentials:

```javascript
const EMAILJS_CONFIG = {
  serviceId: 'service_xxxxxxx', // Replace with your Service ID from Step 2
  templateIdToCompany: 'template_company', // Replace with Template 1 ID from Step 3
  templateIdToCustomer: 'template_customer', // Replace with Template 2 ID from Step 3
  publicKey: 'YOUR_PUBLIC_KEY_HERE' // Replace with Public Key from Step 4
};
```

## Step 6: Test Your Setup

1. Save all files
2. Start your development server (if not already running):
   ```bash
   npm start
   ```
3. Navigate to the Contact page
4. Fill out the form with test data
5. Click "Send Message"
6. Check:
   - Company email (shenal@emberroutes.com) should receive the inquiry
   - Customer email should receive a confirmation

## Important Notes

### Email Deliverability

1. **PrivateEmail Configuration**:
   - Make sure your PrivateEmail account is active
   - Verify SMTP settings are correct
   - Check spam folder if emails don't arrive

2. **EmailJS Free Plan Limits**:
   - 200 emails per month
   - Upgrade if you need more

3. **Domain Authentication** (Recommended):
   - Set up SPF and DKIM records for emberroutes.com
   - This improves email deliverability
   - Contact PrivateEmail support for instructions

### Security Best Practices

1. **Never commit credentials to Git**:
   - Consider using environment variables for production
   - Create a `.env` file (already in `.gitignore`)

2. **Email Rate Limiting**:
   - EmailJS has built-in rate limiting
   - Consider adding client-side rate limiting if needed

### Troubleshooting

**Emails not sending?**
- Check browser console for errors
- Verify EmailJS service is connected
- Check template IDs match exactly
- Ensure internet connection is active

**Emails going to spam?**
- Set up SPF/DKIM records
- Use a verified domain
- Avoid spam trigger words

**SMTP connection issues?**
- Verify SMTP settings in EmailJS dashboard
- Check PrivateEmail credentials
- Try using Gmail temporarily to test

## Environment Variables (Optional - For Production)

For better security in production, create a `.env` file:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
REACT_APP_EMAILJS_TEMPLATE_COMPANY=template_company
REACT_APP_EMAILJS_TEMPLATE_CUSTOMER=template_customer
REACT_APP_EMAILJS_PUBLIC_KEY=YOUR_PUBLIC_KEY_HERE
```

Then update `emailService.js`:

```javascript
const EMAILJS_CONFIG = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateIdToCompany: process.env.REACT_APP_EMAILJS_TEMPLATE_COMPANY,
  templateIdToCustomer: process.env.REACT_APP_EMAILJS_TEMPLATE_CUSTOMER,
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY
};
```

## Support

If you encounter any issues:
- EmailJS Documentation: https://www.emailjs.com/docs/
- PrivateEmail Support: https://www.privateemail.com/support
- Check the browser console for error messages

---

**Setup completed!** Your contact form will now send emails to both shenal@emberroutes.com and the customer.

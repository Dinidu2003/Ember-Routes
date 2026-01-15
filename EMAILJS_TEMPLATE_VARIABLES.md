# EmailJS Template Variable Reference

## ⚠️ IMPORTANT: Update Your EmailJS Templates

Your templates need to use these **exact variable names** to display the data correctly.

---

## 📧 Template 1: Company Email (To shenal@emberroutes.com)

### Go to: https://dashboard.emailjs.com/admin/templates
### Edit your company template and use these variables:

**Subject:**
```
New Contact Form Submission - {{subject}}
```

**Email Body (HTML):**
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      background-color: #ffffff;
      color: #1a1a1a;
    }
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    .header {
      background-color: #1B4332;
      padding: 40px 40px 35px;
      border-bottom: 3px solid #2D6A4F;
    }
    .logo-text {
      color: #ffffff;
      font-size: 28px;
      font-weight: 600;
      margin: 0;
      letter-spacing: 2px;
    }
    .tagline {
      color: #ffffff;
      opacity: 0.7;
      font-size: 12px;
      margin: 8px 0 0 0;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    .content {
      padding: 45px 40px;
    }
    .title {
      font-size: 20px;
      font-weight: 600;
      color: #1B4332;
      margin: 0 0 8px 0;
    }
    .subtitle {
      font-size: 14px;
      color: #666666;
      margin: 0 0 35px 0;
    }
    .divider {
      height: 1px;
      background-color: #e5e5e5;
      margin: 30px 0;
    }
    .info-section {
      margin: 30px 0;
    }
    .info-row {
      display: table;
      width: 100%;
      margin-bottom: 16px;
      padding-bottom: 16px;
      border-bottom: 1px solid #f5f5f5;
    }
    .info-row:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }
    .info-label {
      display: table-cell;
      width: 100px;
      font-weight: 500;
      color: #666666;
      font-size: 13px;
      padding-right: 20px;
      vertical-align: top;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .info-value {
      display: table-cell;
      color: #1a1a1a;
      font-size: 15px;
      font-weight: 400;
      word-break: break-word;
    }
    .message-section {
      margin: 35px 0;
      padding: 30px;
      background-color: #fafafa;
      border-left: 3px solid #1B4332;
    }
    .message-label {
      font-weight: 500;
      color: #666666;
      font-size: 13px;
      margin: 0 0 15px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .message-content {
      color: #1a1a1a;
      line-height: 1.7;
      font-size: 15px;
      white-space: pre-wrap;
      margin: 0;
    }
    .footer {
      background-color: #f8f8f8;
      padding: 30px 40px;
      border-top: 1px solid #e5e5e5;
    }
    .footer-text {
      font-size: 12px;
      color: #666666;
      margin: 6px 0;
      line-height: 1.6;
    }
    .reply-section {
      margin: 35px 0;
      padding: 25px;
      background-color: #f8f8f8;
      text-align: center;
      border-radius: 4px;
    }
    .reply-text {
      font-size: 13px;
      color: #666666;
      margin: 0 0 15px 0;
    }
    .reply-button {
      display: inline-block;
      background-color: #1B4332;
      color: #ffffff;
      padding: 12px 30px;
      text-decoration: none;
      border-radius: 3px;
      font-weight: 500;
      font-size: 14px;
      letter-spacing: 0.5px;
    }
    @media only screen and (max-width: 600px) {
      .header { padding: 30px 25px; }
      .content { padding: 35px 25px; }
      .message-section { padding: 20px; }
      .footer { padding: 25px; }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h1 class="logo-text">EMBER ROUTES</h1>
      <p class="tagline">Travel Agency</p>
    </div>
    
    <div class="content">
      <h2 class="title">New Contact Form Submission</h2>
      <p class="subtitle">You have received a new inquiry from your website</p>
      
      <div class="info-section">
        <div class="info-row">
          <div class="info-label">Name</div>
          <div class="info-value">{{from_name}}</div>
        </div>
        <div class="info-row">
          <div class="info-label">Email</div>
          <div class="info-value">{{from_email}}</div>
        </div>
        <div class="info-row">
          <div class="info-label">Phone</div>
          <div class="info-value">{{from_phone}}</div>
        </div>
        <div class="info-row">
          <div class="info-label">Subject</div>
          <div class="info-value">{{subject}}</div>
        </div>
      </div>
      
      <div class="message-section">
        <div class="message-label">Message</div>
        <p class="message-content">{{message}}</p>
      </div>
      
      <div class="reply-section">
        <p class="reply-text">Reply directly to the customer</p>
        <a href="mailto:{{reply_to}}" class="reply-button">Reply to {{from_name}}</a>
      </div>
    </div>
    
    <div class="footer">
      <p class="footer-text"><strong>Ember Routes</strong></p>
      <p class="footer-text">shenal@emberroutes.com • +94 77 123 4567</p>
      <p class="footer-text" style="margin-top: 15px; opacity: 0.7;">
        This is an automated notification from your contact form
      </p>
    </div>
  </div>
</body>
</html>
```

**Email Settings:**
- **To Email**: shenal@emberroutes.com (or use {{to_email}})
- **From Name**: Ember Routes Contact Form
- **Reply To**: {{reply_to}}

---

## 📧 Template 2: Customer Confirmation Email

### Edit your customer template and use these variables:

**Subject:**
```
Thank you for contacting Ember Routes
```

**Email Body (HTML):**
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      background-color: #ffffff;
      color: #1a1a1a;
    }
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    .header {
      background-color: #1B4332;
      padding: 45px 40px;
      text-align: center;
      border-bottom: 3px solid #2D6A4F;
    }
    .logo-text {
      color: #ffffff;
      font-size: 28px;
      font-weight: 600;
      margin: 0;
      letter-spacing: 2px;
    }
    .tagline {
      color: #ffffff;
      opacity: 0.7;
      font-size: 12px;
      margin: 8px 0 0 0;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    .content {
      padding: 45px 40px;
    }
    .greeting {
      font-size: 24px;
      font-weight: 600;
      color: #1B4332;
      margin: 0 0 20px 0;
    }
    .intro-text {
      color: #333333;
      font-size: 15px;
      line-height: 1.7;
      margin: 0 0 30px 0;
    }
    .highlight-box {
      background-color: #fafafa;
      border-left: 3px solid #1B4332;
      padding: 20px 25px;
      margin: 30px 0;
    }
    .highlight-text {
      font-size: 14px;
      color: #1a1a1a;
      margin: 0;
      font-weight: 500;
    }
    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #1B4332;
      margin: 35px 0 20px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-size: 13px;
    }
    .divider {
      height: 1px;
      background-color: #e5e5e5;
      margin: 30px 0;
    }
    .info-row {
      display: table;
      width: 100%;
      margin-bottom: 14px;
      padding-bottom: 14px;
      border-bottom: 1px solid #f5f5f5;
    }
    .info-row:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }
    .info-label {
      display: table-cell;
      width: 90px;
      font-weight: 500;
      color: #666666;
      font-size: 13px;
      padding-right: 20px;
      vertical-align: top;
    }
    .info-value {
      display: table-cell;
      color: #1a1a1a;
      font-size: 14px;
      word-break: break-word;
    }
    .message-section {
      margin: 25px 0;
      padding: 25px;
      background-color: #fafafa;
      border-radius: 4px;
    }
    .message-label {
      font-weight: 500;
      color: #666666;
      font-size: 13px;
      margin: 0 0 12px 0;
    }
    .message-content {
      color: #1a1a1a;
      line-height: 1.7;
      font-size: 14px;
      white-space: pre-wrap;
      margin: 0;
    }
    .contact-section {
      background-color: #f8f8f8;
      padding: 30px;
      margin: 35px 0;
      border-radius: 4px;
      text-align: center;
    }
    .contact-title {
      font-size: 16px;
      font-weight: 600;
      color: #1B4332;
      margin: 0 0 20px 0;
    }
    .contact-grid {
      display: table;
      width: 100%;
      margin-top: 20px;
    }
    .contact-item {
      display: table-cell;
      width: 50%;
      padding: 15px;
      vertical-align: top;
    }
    .contact-label {
      font-size: 11px;
      color: #666666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }
    .contact-value {
      font-size: 14px;
      color: #1a1a1a;
      font-weight: 500;
    }
    .footer {
      background-color: #1B4332;
      padding: 35px 40px;
      border-top: 3px solid #2D6A4F;
      text-align: center;
    }
    .footer-logo {
      font-size: 18px;
      font-weight: 600;
      color: #ffffff;
      margin: 0 0 15px 0;
      letter-spacing: 1px;
    }
    .footer-text {
      font-size: 12px;
      color: #ffffff;
      margin: 6px 0;
      line-height: 1.6;
      opacity: 0.9;
    }
    @media only screen and (max-width: 600px) {
      .header { padding: 35px 25px; background-color: #1B4332; }
      .content { padding: 35px 25px; }
      .message-section { padding: 20px; }
      .contact-section { padding: 25px 20px; }
      .footer { padding: 30px 25px; background-color: #1B4332; }
      .contact-grid { display: block; }
      .contact-item { display: block; width: 100%; padding: 10px 0; }
      .footer-logo { color: #ffffff; }
      .footer-text { color: #ffffff; }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h1 class="logo-text">EMBER ROUTES</h1>
      <p class="tagline">Travel Agency</p>
    </div>
    
    <div class="content">
      <h2 class="greeting">Hello {{to_name}},</h2>
      
      <p class="intro-text">
        Thank you for contacting Ember Routes. We have received your message and our team will review your inquiry shortly.
      </p>
      
      <div class="highlight-box">
        <p class="highlight-text">We aim to respond to all inquiries within 24 hours during business days.</p>
      </div>
      
      <h3 class="section-title">Your Inquiry Summary</h3>
      
      <div class="info-row">
        <div class="info-label">Subject</div>
        <div class="info-value">{{subject}}</div>
      </div>
      <div class="info-row">
        <div class="info-label">Email</div>
        <div class="info-value">{{customer_email}}</div>
      </div>
      <div class="info-row">
        <div class="info-label">Phone</div>
        <div class="info-value">{{customer_phone}}</div>
      </div>
      
      <div class="message-section">
        <div class="message-label">Your Message:</div>
        <p class="message-content">{{message}}</p>
      </div>
      
      <div class="divider"></div>
      
      <div class="contact-section">
        <h3 class="contact-title">Contact Information</h3>
        <p style="font-size: 13px; color: #666666; margin: 0 0 20px 0;">Need immediate assistance? Reach us directly:</p>
        
        <div class="contact-grid">
          <div class="contact-item">
            <div class="contact-label">Email</div>
            <div class="contact-value">{{company_email}}</div>
          </div>
          <div class="contact-item">
            <div class="contact-label">Phone</div>
            <div class="contact-value">{{company_phone}}</div>
          </div>
        </div>
      </div>
      
      <p class="intro-text" style="text-align: center; margin-top: 30px; color: #666666;">
        We look forward to assisting you with your travel plans.
      </p>
    </div>
    
    <div class="footer">
      <div class="footer-logo">EMBER ROUTES</div>
      <p class="footer-text">{{company_email}} • {{company_phone}}</p>
      <p class="footer-text" style="margin-top: 20px; opacity: 0.7;">
        This is an automated confirmation email.<br>
        © 2025 Ember Routes. All rights reserved.
      </p>
    </div>
  </div>
</body>
</html>
```

**Email Settings:**
- **To Email**: {{to_email}}
- **From Name**: Ember Routes
- **From Email**: shenal@emberroutes.com

---

## ✅ Variable List (Copy-Paste Ready)

### For Company Template, use these variables:
- `{{from_name}}` - Customer's name
- `{{from_email}}` - Customer's email
- `{{from_phone}}` - Customer's phone
- `{{subject}}` - Inquiry subject (formatted)
- `{{message}}` - Customer's message
- `{{reply_to}}` - Customer's email for reply

### For Customer Template, use these variables:
- `{{to_name}}` - Customer's name
- `{{to_email}}` - Customer's email (for To field)
- `{{customer_name}}` - Customer's name
- `{{customer_email}}` - Customer's email
- `{{customer_phone}}` - Customer's phone
- `{{subject}}` - Inquiry subject (formatted)
- `{{message}}` - Customer's message
- `{{company_email}}` - shenal@emberroutes.com
- `{{company_phone}}` - +94 77 123 4567

---

## 🔧 How to Update Templates

1. Go to https://dashboard.emailjs.com/admin/templates
2. Click on each template to edit
3. Copy the HTML from above
4. Paste into the template editor
5. Make sure variable names match exactly (including the `{{}}`)
6. Save the template
7. Test again!

---

## 📝 Subject Values

The subject field now automatically converts to readable text:
- `general` → "General Inquiry"
- `booking` → "New Booking"
- `existing` → "Existing Booking"
- `custom` → "Custom Tour"
- `group` → "Group Travel"

---

After updating your templates, **test the form again** and all fields should display correctly!

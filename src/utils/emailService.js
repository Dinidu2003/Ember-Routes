import emailjs from '@emailjs/browser';

// EmailJS configuration
// You'll need to replace these with your actual EmailJS credentials
const EMAILJS_CONFIG = {
  serviceId: 'service_v3drl7s', // Replace with your EmailJS service ID
  templateIdToCompany: 'template_jymwxxo', // Template for company email
  templateIdToCustomer: 'template_sra330z', // Template for customer confirmation
  publicKey: 'xWmcI4IQCwCxwAnAI' // Replace with your EmailJS public key
};

/**
 * Convert subject value to readable text
 */
const getSubjectText = (subjectValue) => {
  const subjectMap = {
    'general': 'General Inquiry',
    'booking': 'New Booking',
    'existing': 'Existing Booking',
    'custom': 'Custom Tour',
    'group': 'Group Travel'
  };
  return subjectMap[subjectValue] || subjectValue || 'General Inquiry';
};

/**
 * Initialize EmailJS with public key
 */
export const initEmailJS = () => {
  emailjs.init(EMAILJS_CONFIG.publicKey);
};

/**
 * Send email to company (shenal@emberroutes.com)
 * @param {Object} formData - Form data from contact form
 * @returns {Promise}
 */
export const sendEmailToCompany = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name || 'No name provided',
      from_email: formData.email || 'No email provided',
      from_phone: formData.phone || 'No phone provided',
      subject: getSubjectText(formData.subject),
      message: formData.message || 'No message provided',
      to_email: 'shenal@emberroutes.com',
      reply_to: formData.email,
      // Additional fields for compatibility
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      customer_message: formData.message
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateIdToCompany,
      templateParams,
      EMAILJS_CONFIG.publicKey
    );

    console.log('Email sent to company successfully:', response);
    return response;
  } catch (error) {
    console.error('Error sending email to company:', error);
    throw error;
  }
};

/**
 * Send confirmation email to customer
 * @param {Object} formData - Form data from contact form
 * @returns {Promise}
 */
export const sendConfirmationToCustomer = async (formData) => {
  try {
    const templateParams = {
      to_name: formData.name || 'Valued Customer',
      to_email: formData.email,
      customer_name: formData.name || 'Valued Customer',
      customer_email: formData.email || '',
      customer_phone: formData.phone || 'Not provided',
      subject: getSubjectText(formData.subject),
      message: formData.message || '',
      company_email: 'shenal@emberroutes.com',
      company_phone: '+94 77 123 4567',
      // Additional fields for compatibility
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      customer_message: formData.message
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateIdToCustomer,
      templateParams,
      EMAILJS_CONFIG.publicKey
    );

    console.log('Confirmation email sent to customer successfully:', response);
    return response;
  } catch (error) {
    console.error('Error sending confirmation email to customer:', error);
    throw error;
  }
};

/**
 * Send both emails (to company and customer)
 * @param {Object} formData - Form data from contact form
 * @returns {Promise<Object>} - Results of both email sends
 */
export const sendContactFormEmails = async (formData) => {
  try {
    // Send both emails in parallel
    const [companyEmailResult, customerEmailResult] = await Promise.all([
      sendEmailToCompany(formData),
      sendConfirmationToCustomer(formData)
    ]);

    return {
      success: true,
      companyEmail: companyEmailResult,
      customerEmail: customerEmailResult
    };
  } catch (error) {
    console.error('Error sending contact form emails:', error);
    throw error;
  }
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Validate phone number (basic validation)
 * @param {string} phone - Phone number to validate
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
  // Basic validation - adjust regex based on your requirements
  const re = /^[\d\s\-\+\(\)]+$/;
  return phone.length >= 10 && re.test(phone);
};

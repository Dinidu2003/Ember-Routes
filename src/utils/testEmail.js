// Email Test Script
// This script tests the EmailJS configuration

import emailjs from '@emailjs/browser';

const EMAILJS_CONFIG = {
  serviceId: 'service_v3drl7s',
  templateIdToCompany: 'template_jymwxxo',
  templateIdToCustomer: 'template_sra330zz',
  publicKey: 'xWmcI4IQCwCxwAnAI'
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

// Test data
const testFormData = {
  name: 'Test Customer',
  email: 'test@example.com', // Replace with your actual email to receive confirmation
  phone: '+94 77 123 4567',
  subject: 'Test - Email System Check',
  message: 'This is a test message to verify the email system is working correctly.'
};

console.log('🧪 Testing EmailJS Configuration...\n');
console.log('Configuration:');
console.log('- Service ID:', EMAILJS_CONFIG.serviceId);
console.log('- Company Template ID:', EMAILJS_CONFIG.templateIdToCompany);
console.log('- Customer Template ID:', EMAILJS_CONFIG.templateIdToCustomer);
console.log('- Public Key:', EMAILJS_CONFIG.publicKey.substring(0, 8) + '...');
console.log('\n📧 Sending test emails...\n');

// Test sending email to company
async function testCompanyEmail() {
  console.log('1️⃣ Testing email to company (shenal@emberroutes.com)...');
  
  try {
    const templateParams = {
      from_name: testFormData.name,
      from_email: testFormData.email,
      from_phone: testFormData.phone,
      subject: testFormData.subject,
      message: testFormData.message,
      to_email: 'shenal@emberroutes.com',
      reply_to: testFormData.email
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateIdToCompany,
      templateParams,
      EMAILJS_CONFIG.publicKey
    );

    console.log('✅ SUCCESS! Email sent to company');
    console.log('   Status:', response.status);
    console.log('   Text:', response.text);
    return true;
  } catch (error) {
    console.error('❌ FAILED to send email to company');
    console.error('   Error:', error.text || error.message);
    console.error('   Details:', error);
    return false;
  }
}

// Test sending confirmation to customer
async function testCustomerEmail() {
  console.log('\n2️⃣ Testing confirmation email to customer...');
  
  try {
    const templateParams = {
      to_name: testFormData.name,
      to_email: testFormData.email,
      customer_name: testFormData.name,
      customer_email: testFormData.email,
      customer_phone: testFormData.phone,
      subject: testFormData.subject,
      message: testFormData.message,
      company_email: 'shenal@emberroutes.com',
      company_phone: '+94 77 123 4567'
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateIdToCustomer,
      templateParams,
      EMAILJS_CONFIG.publicKey
    );

    console.log('✅ SUCCESS! Confirmation email sent to customer');
    console.log('   Status:', response.status);
    console.log('   Text:', response.text);
    return true;
  } catch (error) {
    console.error('❌ FAILED to send confirmation email');
    console.error('   Error:', error.text || error.message);
    console.error('   Details:', error);
    return false;
  }
}

// Run tests
async function runTests() {
  const companySuccess = await testCompanyEmail();
  const customerSuccess = await testCustomerEmail();
  
  console.log('\n' + '='.repeat(50));
  console.log('📊 TEST RESULTS:');
  console.log('='.repeat(50));
  console.log('Email to Company:', companySuccess ? '✅ PASSED' : '❌ FAILED');
  console.log('Email to Customer:', customerSuccess ? '✅ PASSED' : '❌ FAILED');
  console.log('='.repeat(50));
  
  if (companySuccess && customerSuccess) {
    console.log('\n🎉 ALL TESTS PASSED!');
    console.log('Your email system is configured correctly.');
    console.log('\nNext steps:');
    console.log('1. Check shenal@emberroutes.com inbox for the test email');
    console.log('2. Check test@example.com (or your email) for confirmation');
    console.log('3. Try submitting the contact form on your website');
  } else {
    console.log('\n⚠️ SOME TESTS FAILED');
    console.log('\nTroubleshooting:');
    console.log('1. Verify your EmailJS service is active');
    console.log('2. Check template IDs match exactly');
    console.log('3. Ensure SMTP settings are correct in EmailJS dashboard');
    console.log('4. Check browser console for detailed error messages');
  }
}

runTests();

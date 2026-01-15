// Fill Details Component - User inquiry/booking form
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const FillDetails = ({ 
  tourName = "Sri Lanka Adventure Tour",
  onSubmit,
  title = "Ready to Book Your Adventure?",
  subtitle = "Fill out your details below and we'll get back to you within 24 hours",
  showPricing = true,
  className = ""
}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    travelers: '2',
    travelDate: '',
    duration: '7',
    accommodationType: 'luxury',
    specialRequests: '',
    newsletter: false,
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [focusedField, setFocusedField] = useState(null);

  const validateField = (name, value) => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        return value.trim().length < 2 ? 'Must be at least 2 characters' : '';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? 'Please enter a valid email address' : '';
      case 'phone':
        const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
        return !phoneRegex.test(value) ? 'Please enter a valid phone number' : '';
      case 'country':
        return value.trim().length < 2 ? 'Please select your country' : '';
      case 'travelDate':
        const selectedDate = new Date(value);
        const today = new Date();
        const maxDate = new Date();
        maxDate.setFullYear(today.getFullYear() + 2);
        return selectedDate < today ? 'Travel date must be in the future' :
               selectedDate > maxDate ? 'Travel date must be within 2 years' : '';
      case 'terms':
        return !value ? 'You must accept the terms and conditions' : '';
      default:
        return '';
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: fieldValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== 'newsletter' && key !== 'specialRequests') {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      // Simulate API call with shorter delay for testing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (onSubmit) {
        await onSubmit(formData);
      }

      // Set success status immediately
      setSubmitStatus('success');
      console.log('Form submitted successfully!'); // Debug log
      
      // Reset form and clear success message after longer delay
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          country: '',
          travelers: '2',
          travelDate: '',
          duration: '7',
          accommodationType: 'luxury',
          specialRequests: '',
          newsletter: false,
          terms: false
        });
        setSubmitStatus(null);
      }, 5000); // Increased to 5 seconds so you can see it
    } catch (error) {
      console.error('Form submission error:', error); // Debug log
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
    'France', 'Italy', 'Spain', 'Netherlands', 'Sweden', 'Japan', 'Singapore', 
    'India', 'Other'
  ];

  return (
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-coconut-white to-neutral-sand relative overflow-hidden ${className}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-sunset-gold/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-slate-lavender/30 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-jungle-green/20 rounded-full blur-xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.span
            className="inline-block px-6 py-3 bg-gradient-to-r from-sunset-gold/20 to-slate-lavender/20 backdrop-blur-sm rounded-full text-jungle-green font-semibold text-sm mb-6 border border-sunset-gold/30"
            variants={itemVariants}
          >
            📝 Book Your Journey
          </motion.span>

          <motion.h2 
            className="text-4xl lg:text-5xl font-display font-bold text-jungle-green mb-6"
            variants={itemVariants}
          >
            {title}
          </motion.h2>

          <motion.p 
            className="text-lg text-slate-lavender max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Form Container */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {showPricing && (
            <div className="bg-gradient-to-r from-jungle-green to-slate-lavender text-white p-6 lg:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{tourName}</h3>
                  <p className="text-white/90 text-sm">Complete package with all inclusions</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">$1,299</div>
                  <div className="text-white/80 text-sm">per person</div>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-6 lg:p-8">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Personal Information */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('firstName')}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 ${
                    errors.firstName ? 'border-red-500 bg-red-50' :
                    focusedField === 'firstName' ? 'border-sunset-gold bg-sunset-gold/5' :
                    'border-neutral-sand hover:border-slate-lavender'
                  } focus:outline-none focus:ring-2 focus:ring-sunset-gold/30`}
                  placeholder="Enter your first name"
                />
                <AnimatePresence>
                  {errors.firstName && (
                    <motion.p
                      className="text-red-500 text-xs mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {errors.firstName}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('lastName')}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 ${
                    errors.lastName ? 'border-red-500 bg-red-50' :
                    focusedField === 'lastName' ? 'border-sunset-gold bg-sunset-gold/5' :
                    'border-neutral-sand hover:border-slate-lavender'
                  } focus:outline-none focus:ring-2 focus:ring-sunset-gold/30`}
                  placeholder="Enter your last name"
                />
                <AnimatePresence>
                  {errors.lastName && (
                    <motion.p
                      className="text-red-500 text-xs mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {errors.lastName}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 ${
                    errors.email ? 'border-red-500 bg-red-50' :
                    focusedField === 'email' ? 'border-sunset-gold bg-sunset-gold/5' :
                    'border-neutral-sand hover:border-slate-lavender'
                  } focus:outline-none focus:ring-2 focus:ring-sunset-gold/30`}
                  placeholder="your.email@example.com"
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      className="text-red-500 text-xs mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 ${
                    errors.phone ? 'border-red-500 bg-red-50' :
                    focusedField === 'phone' ? 'border-sunset-gold bg-sunset-gold/5' :
                    'border-neutral-sand hover:border-slate-lavender'
                  } focus:outline-none focus:ring-2 focus:ring-sunset-gold/30`}
                  placeholder="+1 (555) 123-4567"
                />
                <AnimatePresence>
                  {errors.phone && (
                    <motion.p
                      className="text-red-500 text-xs mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {errors.phone}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Country *
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('country')}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 ${
                    errors.country ? 'border-red-500 bg-red-50' :
                    focusedField === 'country' ? 'border-sunset-gold bg-sunset-gold/5' :
                    'border-neutral-sand hover:border-slate-lavender'
                  } focus:outline-none focus:ring-2 focus:ring-sunset-gold/30`}
                >
                  <option value="">Select your country</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
                <AnimatePresence>
                  {errors.country && (
                    <motion.p
                      className="text-red-500 text-xs mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {errors.country}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Number of Travelers
                </label>
                <select
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-sand hover:border-slate-lavender focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300"
                >
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Preferred Travel Date *
                </label>
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('travelDate')}
                  onBlur={handleBlur}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 ${
                    errors.travelDate ? 'border-red-500 bg-red-50' :
                    focusedField === 'travelDate' ? 'border-sunset-gold bg-sunset-gold/5' :
                    'border-neutral-sand hover:border-slate-lavender'
                  } focus:outline-none focus:ring-2 focus:ring-sunset-gold/30`}
                />
                <AnimatePresence>
                  {errors.travelDate && (
                    <motion.p
                      className="text-red-500 text-xs mt-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {errors.travelDate}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-jungle-green mb-2">
                  Tour Duration
                </label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-sand hover:border-slate-lavender focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300"
                >
                  <option value="3">3 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">7 Days</option>
                  <option value="10">10 Days</option>
                  <option value="14">14 Days</option>
                  <option value="custom">Custom Duration</option>
                </select>
              </motion.div>
            </motion.div>

            {/* Additional Preferences */}
            <motion.div variants={itemVariants} className="mb-8">
              <label className="block text-sm font-semibold text-jungle-green mb-2">
                Accommodation Preference
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['budget', 'comfort', 'luxury'].map(type => (
                  <label key={type} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="accommodationType"
                      value={type}
                      checked={formData.accommodationType === type}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-4 rounded-xl border-2 transition-all duration-300 text-center ${
                      formData.accommodationType === type
                        ? 'border-sunset-gold bg-sunset-gold/10 text-jungle-green'
                        : 'border-neutral-sand hover:border-slate-lavender text-slate-lavender'
                    }`}>
                      <div className="font-semibold capitalize">{type}</div>
                      <div className="text-xs mt-1">
                        {type === 'budget' ? '3-star hotels' :
                         type === 'comfort' ? '4-star hotels' :
                         '5-star luxury hotels'}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </motion.div>

            {/* Special Requests */}
            <motion.div variants={itemVariants} className="mb-8">
              <label className="block text-sm font-semibold text-jungle-green mb-2">
                Special Requests or Requirements
              </label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-neutral-sand hover:border-slate-lavender focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300 resize-none"
                placeholder="Any dietary restrictions, accessibility needs, special celebrations, or other requests..."
              />
            </motion.div>

            {/* Checkboxes */}
            <motion.div variants={itemVariants} className="space-y-4 mb-8">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-sunset-gold border-neutral-sand rounded focus:ring-sunset-gold/30 focus:ring-2 mt-0.5"
                />
                <span className="text-sm text-slate-lavender leading-relaxed">
                  Subscribe to our newsletter for travel tips, exclusive deals, and destination inspiration
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-sunset-gold border-neutral-sand rounded focus:ring-sunset-gold/30 focus:ring-2 mt-0.5"
                />
                <span className="text-sm text-slate-lavender leading-relaxed">
                  I agree to the <a href="#" className="text-jungle-green hover:text-ceylon-red underline">terms and conditions</a> and <a href="#" className="text-jungle-green hover:text-ceylon-red underline">privacy policy</a> *
                </span>
              </label>
              <AnimatePresence>
                {errors.terms && (
                  <motion.p
                    className="text-red-500 text-xs ml-8"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {errors.terms}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                variant="secondary"
                size="lg"
                disabled={isSubmitting}
                className="w-full relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div
                      key="loading"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.div
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Processing...
                    </motion.div>
                  ) : (
                    <motion.div
                      key="submit"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Inquiry
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>

            {/* Success/Error Messages */}
            <AnimatePresence>
              {submitStatus && (
                <motion.div
                  className={`mt-6 p-6 rounded-xl shadow-lg ${
                    submitStatus === 'success' 
                      ? 'bg-green-100 border-2 border-green-300 text-green-800'
                      : 'bg-red-100 border-2 border-red-300 text-red-800'
                  }`}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3">
                    {submitStatus === 'success' ? (
                      <div className="flex-shrink-0">
                        <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    ) : (
                      <div className="flex-shrink-0">
                        <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-lg">
                        {submitStatus === 'success' ? 'Success!' : 'Error'}
                      </p>
                      <p className="mt-1">
                        {submitStatus === 'success' 
                          ? "Thank you for your inquiry! We'll be in touch within 24 hours to help plan your perfect Sri Lankan adventure."
                          : "Something went wrong. Please try again or contact us directly."
                        }
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Contact Alternative */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-slate-lavender mb-4">
            Prefer to speak with someone directly?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="outline" size="md">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              +94 11 234 5678
            </Button>
            <Button variant="outline" size="md">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              tours@ceylonexplorer.com
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FillDetails;
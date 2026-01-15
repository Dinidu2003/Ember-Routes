import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  PaperAirplaneIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  UserIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import Button from '../ui/Button';
import { sendContactFormEmails, initEmailJS, validateEmail } from '../../utils/emailService';

const ContactDetails = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Initialize EmailJS on component mount
  useEffect(() => {
    initEmailJS();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error message when user starts typing
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    
    // Validate email
    if (!validateEmail(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      setIsSubmitting(false);
      return;
    }

    // Validate required fields
    if (!formData.name.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }
    
    try {
      // Send emails to both company and customer
      await sendContactFormEmails(formData);
      
      console.log('Form submitted successfully:', formData);
      setSubmitStatus('success');
      
      // Reset form after success
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        setSubmitStatus(null);
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setErrorMessage(
        error.text || 
        'Failed to send message. Please try again or contact us directly at shenal@emberroutes.com'
      );
      setTimeout(() => {
        setSubmitStatus(null);
        setErrorMessage('');
      }, 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: PhoneIcon,
      title: "Phone",
      details: ["+94 704 487 084"],
      description: "Call us for immediate assistance",
      bgGradient: "from-emerald-green/20 to-emerald-green/10",
      iconBg: "bg-emerald-green",
      iconColor: "text-dark-forest"
    },
    {
      icon: EnvelopeIcon,
      title: "Email",
      details: ["shenal@emberroutes.com"],
      description: "Send us your travel inquiries",
      bgGradient: "from-forest-green/20 to-forest-green/10",
      iconBg: "bg-forest-green",
      iconColor: "text-coconut-white"
    },
    {
      icon: MapPinIcon,
      title: "Office",
      details: ["174/A, D.D.Perera Mawatha", "Niwanthidiya, Piliyandala"],
      description: "Visit our office for personalized service",
      bgGradient: "from-crimson-red/20 to-crimson-red/10",
      iconBg: "bg-crimson-red",
      iconColor: "text-coconut-white"
    },
    {
      icon: ClockIcon,
      title: "Business Hours",
      details: ["Monday to Friday: 9 AM - 6 PM", "Saturday: 9 AM - 2 PM"],
      description: "We're here when you need us",
      bgGradient: "from-dark-forest/20 to-dark-forest/10",
      iconBg: "bg-dark-forest",
      iconColor: "text-coconut-white"
    }
  ];

  return (
    <section id="contact-details" className="py-20 bg-gradient-to-br from-coconut-white via-light-gray/50 to-forest-green/5">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark-forest mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-slate-lavender max-w-2xl mx-auto">
              Ready to explore Sri Lanka? Let's plan your perfect adventure together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-neutral-sand rounded-2xl p-8 shadow-premium"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-display font-bold text-jungle-green mb-3">
                  Send Us a Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-jungle-green mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-lavender" aria-hidden="true" />
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-slate-lavender/30 rounded-lg focus:ring-2 focus:ring-sunset-gold focus:border-transparent transition-all duration-300 bg-coconut-white"
                        placeholder="Enter your full name"
                        aria-describedby="name-help"
                        autoComplete="name"
                      />
                    </div>
                    <span id="name-help" className="sr-only">Enter your full name for contact purposes</span>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-jungle-green mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-lavender" aria-hidden="true" />
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-slate-lavender/30 rounded-lg focus:ring-2 focus:ring-sunset-gold focus:border-transparent transition-all duration-300 bg-coconut-white"
                        placeholder="Enter your email"
                        aria-describedby="email-help"
                        autoComplete="email"
                      />
                    </div>
                    <span id="email-help" className="sr-only">Enter a valid email address where we can reach you</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-jungle-green mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-lavender" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-slate-lavender/30 rounded-lg focus:ring-2 focus:ring-sunset-gold focus:border-transparent transition-all duration-300 bg-coconut-white"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-jungle-green mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-lavender/30 rounded-lg focus:ring-2 focus:ring-sunset-gold focus:border-transparent transition-all duration-300 bg-coconut-white"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="booking">New Booking</option>
                      <option value="existing">Existing Booking</option>
                      <option value="custom">Custom Tour</option>
                      <option value="group">Group Travel</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-jungle-green mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-forest-green/30 rounded-lg focus:ring-2 focus:ring-emerald-green focus:border-transparent transition-all duration-300 bg-coconut-white resize-none"
                    placeholder="Tell us about your travel plans, preferences, dates, or any questions you have..."
                  />
                </div>

                <Button 
                  type="submit"
                  variant="secondary" 
                  size="lg" 
                  className="w-full group"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <PaperAirplaneIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </Button>

                {/* Success/Error Messages */}
                {submitStatus && (
                  <motion.div
                    className={`mt-6 p-4 rounded-xl border shadow-lg ${
                      submitStatus === 'success'
                        ? 'bg-dark-forest/10 border-dark-forest/20 text-dark-forest'
                        : 'bg-crimson-red/10 border-crimson-red/20 text-crimson-red'
                    }`}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-3">
                      {submitStatus === 'success' ? (
                        <div className="flex-shrink-0">
                          <svg className="w-6 h-6 text-dark-forest" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      ) : (
                        <div className="flex-shrink-0">
                          <svg className="w-6 h-6 text-ceylon-red" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                      <div>
                        <p className="font-semibold">
                          {submitStatus === 'success' ? 'Message Sent!' : 'Message Failed'}
                        </p>
                        <p className="text-sm mt-1">
                          {submitStatus === 'success'
                            ? 'Thank you for contacting us! We\'ve sent a confirmation email to your inbox. We\'ll get back to you within 24 hours.'
                            : errorMessage || 'Something went wrong. Please try again or contact us directly at shenal@emberroutes.com'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, margin: '-50px' }}
              className="space-y-6"
            >
              <motion.h3 
                className="text-2xl font-display font-bold text-dark-forest mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Contact Information
              </motion.h3>

              <div className="grid grid-cols-1 gap-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.8 + index * 0.15,
                      ease: "easeOut" 
                    }}
                    viewport={{ once: true, margin: '-50px' }}
                    whileHover={{ 
                      y: -5, 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                    className={`bg-gradient-to-r ${info.bgGradient} rounded-xl p-6 border border-forest-green/20 hover:shadow-lg transition-all duration-300 group cursor-pointer`}
                  >
                    <div className="flex items-start space-x-6">
                      <motion.div 
                        className="flex-shrink-0"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className={`w-12 h-12 ${info.iconBg} rounded-xl flex items-center justify-center shadow-lg transition-shadow duration-300`}>
                          <info.icon className={`w-6 h-6 ${info.iconColor}`} />
                        </div>
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-dark-forest mb-2 group-hover:text-forest-green transition-colors duration-300">
                          {info.title}
                        </h4>
                        <div className="space-y-1 mb-2">
                          {info.details.map((detail, idx) => (
                            <motion.p 
                              key={idx} 
                              className="text-forest-green font-medium text-sm"
                            >
                              {detail}
                            </motion.p>
                          ))}
                        </div>
                        <p className="text-slate-lavender/70 text-xs">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>


            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactDetails;
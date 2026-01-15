// Travel Specialist Component - Contact expert travel consultants
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const TravelSpecialist = ({ 
  title = "Speak to a Travel Specialist",
  subtitle = "Get personalized advice from our Sri Lanka experts",
  showQuickForm = true,
  specialists = [],
  className = ""
}) => {
  const [selectedSpecialist, setSelectedSpecialist] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [quickFormData, setQuickFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredTime: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Default specialists data
  const defaultSpecialists = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Senior Travel Consultant",
      specialization: "Cultural & Heritage Tours",
      experience: "8+ years",
      languages: ["English", "Mandarin", "Sinhala"],
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c5cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.9,
      expertise: ["Temple Tours", "Ancient Cities", "Local Culture"],
      phone: "+94 11 234 5678",
      email: "sarah@ceylonexplorer.com",
      available: "Mon-Fri 9AM-6PM"
    },
    {
      id: 2,
      name: "Rohan Silva",
      title: "Adventure Travel Expert",
      specialization: "Wildlife & Adventure",
      experience: "10+ years",
      languages: ["English", "Sinhala", "Tamil"],
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.8,
      expertise: ["Safari Tours", "Hiking", "Nature Photography"],
      phone: "+94 11 234 5679",
      email: "rohan@ceylonexplorer.com",
      available: "Mon-Sat 8AM-7PM"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "Luxury Travel Curator",
      specialization: "Premium Experiences",
      experience: "6+ years",
      languages: ["English", "Spanish", "French"],
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 4.9,
      expertise: ["Luxury Hotels", "Private Tours", "Spa Retreats"],
      phone: "+94 11 234 5680",
      email: "emily@ceylonexplorer.com",
      available: "Tue-Sat 10AM-8PM"
    }
  ];

  const specialistData = specialists.length > 0 ? specialists : defaultSpecialists;

  const handleQuickFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      
      // Reset form
      setQuickFormData({
        name: '',
        email: '',
        phone: '',
        preferredTime: '',
        message: ''
      });
      
      setTimeout(() => setSubmitStatus(null), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setQuickFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  const specialistVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    hover: {
      y: -10,
      scale: 1.03,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  return (
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-jungle-green to-slate-lavender relative overflow-hidden ${className}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-80 h-80 bg-sunset-gold/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 left-20 w-64 h-64 bg-coconut-white/20 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-ceylon-red/20 rounded-full blur-xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.span
            className="inline-block px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-6 border border-sunset-gold/30"
            variants={itemVariants}
          >
            🗣️ Expert Consultation
          </motion.span>

          <motion.h2 
            className="text-4xl lg:text-6xl font-display font-bold text-white mb-6 drop-shadow-2xl"
            variants={itemVariants}
          >
            {title}
          </motion.h2>

          <motion.p 
            className="text-xl lg:text-2xl text-coconut-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Specialists Cards */}
          <div className="lg:col-span-2">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {specialistData.map((specialist, index) => (
                <motion.div
                  key={specialist.id}
                  className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-white/50"
                  variants={specialistVariants}
                  whileHover="hover"
                  onClick={() => setSelectedSpecialist(specialist)}
                >
                  {/* Specialist Info */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="relative">
                      <img
                        src={specialist.image}
                        alt={specialist.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-sunset-gold/30"
                      />
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-bold text-jungle-green mb-1">
                        {specialist.name}
                      </h3>
                      <p className="text-slate-lavender text-sm font-medium mb-1">
                        {specialist.title}
                      </p>
                      <p className="text-jungle-green text-sm">
                        {specialist.specialization} • {specialist.experience}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-sunset-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm font-semibold text-jungle-green">
                        {specialist.rating}
                      </span>
                    </div>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-jungle-green mb-2">Expertise:</h4>
                    <div className="flex flex-wrap gap-2">
                      {specialist.expertise.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-sunset-gold/20 text-jungle-green text-xs rounded-full border border-sunset-gold/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-jungle-green mb-2">Languages:</h4>
                    <p className="text-slate-lavender text-sm">
                      {specialist.languages.join(', ')}
                    </p>
                  </div>

                  {/* Contact Actions */}
                  <div className="space-y-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`tel:${specialist.phone}`);
                      }}
                    >
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      Call Now
                    </Button>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(`mailto:${specialist.email}`);
                        }}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowContactForm(true);
                        }}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        Chat
                      </Button>
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="mt-4 pt-4 border-t border-neutral-sand/30">
                    <p className="text-xs text-slate-lavender flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      Available: {specialist.available}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Quick Contact Form */}
          {showQuickForm && (
            <div className="lg:col-span-1">
              <motion.div
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 lg:p-8 shadow-xl border border-white/50 sticky top-8"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h3 className="text-2xl font-display font-bold text-jungle-green mb-6">
                  Quick Consultation Request
                </h3>
                
                <form onSubmit={handleQuickFormSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={quickFormData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-sand focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={quickFormData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-sand focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={quickFormData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-sand focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <select
                      name="preferredTime"
                      value={quickFormData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-sand focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300"
                    >
                      <option value="">Preferred Call Time</option>
                      <option value="morning">Morning (9AM-12PM)</option>
                      <option value="afternoon">Afternoon (12PM-5PM)</option>
                      <option value="evening">Evening (5PM-8PM)</option>
                      <option value="anytime">Anytime</option>
                    </select>
                  </div>
                  
                  <div>
                    <textarea
                      name="message"
                      value={quickFormData.message}
                      onChange={handleInputChange}
                      placeholder="Brief message about your travel plans..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-sand focus:outline-none focus:ring-2 focus:ring-sunset-gold/30 focus:border-sunset-gold transition-all duration-300 resize-none"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full"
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
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Sending...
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
                          Request Consultation
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                  
                  {/* Success/Error Messages */}
                  <AnimatePresence>
                    {submitStatus && (
                      <motion.div
                        className={`p-3 rounded-xl text-sm text-center ${
                          submitStatus === 'success' 
                            ? 'bg-green-50 border border-green-200 text-green-700'
                            : 'bg-red-50 border border-red-200 text-red-700'
                        }`}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {submitStatus === 'success' 
                          ? "✅ Request sent! We'll contact you within 2 hours."
                          : "❌ Something went wrong. Please try calling directly."
                        }
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
                
                {/* Emergency Contact */}
                <div className="mt-6 pt-6 border-t border-neutral-sand/30">
                  <p className="text-xs text-slate-lavender text-center mb-2">
                    Need immediate assistance?
                  </p>
                  <div className="text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open('tel:+94112345678')}
                    >
                      📞 Emergency Hotline
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>

        {/* Additional Contact Methods */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-6">
              Other Ways to Reach Us
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-sunset-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-white mb-2">Phone Support</h4>
                <p className="text-coconut-white/80 text-sm">
                  +94 11 234 5678<br />
                  Available 24/7
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-sunset-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-white mb-2">Email Support</h4>
                <p className="text-coconut-white/80 text-sm">
                  specialists@ceylonexplorer.com<br />
                  Response within 2 hours
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-sunset-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-white mb-2">Office Visit</h4>
                <p className="text-coconut-white/80 text-sm">
                  123 Galle Road, Colombo 03<br />
                  Mon-Fri 9AM-6PM
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TravelSpecialist;
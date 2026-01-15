import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDownIcon,
  QuestionMarkCircleIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

const QuestionsAndAnswers = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How can I book a tour?",
      answer: "Contact us through our form, call +94 77 123 4567, or email hello@emberroutes.lk. We'll create a customized itinerary for you."
    },
    {
      question: "What's included in tour packages?",
      answer: "Our packages include accommodation, transportation, English-speaking guide, attraction fees, and selected meals."
    },
    {
      question: "Can you customize tours?",
      answer: "Yes! We specialize in personalized itineraries based on your interests, budget, and travel dates."
    },
    {
      question: "How far in advance should I book?",
      answer: "We recommend 2-4 weeks in advance, especially during peak season (December-March)."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-neutral-sand via-coconut-white to-slate-lavender/10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-jungle-green mb-4">
              FAQ
            </h2>
            <p className="text-lg text-forest-green max-w-xl mx-auto">
              Quick answers to common questions
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`bg-coconut-white rounded-xl border transition-all duration-300 ${
                  openIndex === index 
                    ? 'border-emerald-green shadow-lg' 
                    : 'border-forest-green/20 hover:border-forest-green/40'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left focus:outline-none rounded-xl"
                >
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                      openIndex === index ? 'text-jungle-green' : 'text-jungle-green'
                    }`}>
                      {faq.question}
                    </h3>
                    <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180 text-sunset-gold' : 'text-slate-lavender'
                    }`} />
                  </div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4">
                        <p className="text-slate-lavender text-sm border-t border-slate-lavender/20 pt-3">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
};

export default QuestionsAndAnswers;
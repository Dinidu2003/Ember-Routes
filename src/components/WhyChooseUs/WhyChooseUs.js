import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useScaleIn } from '../../hooks/animations';
import './WhyChooseUs.css';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: 1,
    title: 'Expert Local Guides',
    description: 'Passionate storytellers with deep cultural knowledge and years of experience',
    emoji: '🗺️',
    gradient: 'from-ocean-teal to-blue-500',
    stats: '500+ Tours'
  },
  {
    id: 2,
    title: 'Best Price Guarantee',
    description: 'Transparent pricing with no hidden fees and unbeatable value for money',
    emoji: '💰',
    gradient: 'from-sunset-gold to-orange-500',
    stats: '30% Savings'
  },
  {
    id: 3,
    title: '24/7 Support',
    description: 'Round-the-clock assistance before, during, and after your journey',
    emoji: '🛟',
    gradient: 'from-green-500 to-emerald-600',
    stats: '99% Satisfaction'
  },
  {
    id: 4,
    title: 'Verified & Safe',
    description: 'Licensed drivers, insured vehicles, and safety-first approach',
    emoji: '✅',
    gradient: 'from-purple-500 to-indigo-600',
    stats: '100% Verified'
  },
  {
    id: 5,
    title: 'Custom Experiences',
    description: 'Personalized itineraries tailored to your interests and preferences',
    emoji: '🎯',
    gradient: 'from-pink-500 to-rose-600',
    stats: '1000+ Options'
  },
  {
    id: 6,
    title: 'Instant Booking',
    description: 'Quick and easy reservations with immediate confirmation',
    emoji: '⚡',
    gradient: 'from-cyan-500 to-teal-600',
    stats: '2min Booking'
  }
];

export default function WhyChooseUs() {
  const navigate = useNavigate();
  const titleRef = useFadeUp(0.2);
  const containerRef = useRef();
  const cardRefs = useRef([]);

  useEffect(() => {
    // Staggered animation for cards
    const cards = cardRefs.current;
    
    gsap.fromTo(cards, 
      {
        opacity: 0,
        y: 80,
        scale: 0.8,
        rotationX: 45
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Simple hover animations for each card
    cards.forEach((card, index) => {
      if (card) {
        const tl = gsap.timeline({ paused: true });
        const emoji = card.querySelector('.emoji-icon');
        const stats = card.querySelector('.stats-badge');
        const gradient = card.querySelector('.gradient-bg');
        
        // All hover animations removed
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-neutral-sand via-coconut-white to-neutral-sand relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Circles */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-slate-lavender/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-sunset-gold/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-ceylon-red/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className="text-4xl lg:text-6xl font-display font-bold text-slate-lavender mb-6"
          >
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover what makes us the preferred choice for thousands of travelers exploring Sri Lanka
          </p>
        </div>

        {/* Features Grid */}
        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {features.map((feature, index) => (
            <div
              key={feature.id}
              ref={el => cardRefs.current[index] = el}
              className="feature-card relative"
            >
              {/* Card Background with Gradient */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 h-full shadow-xl border border-white/50 overflow-hidden">
                

                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon and Stats */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="emoji-icon text-5xl transition-all duration-300">
                      {feature.emoji}
                    </div>
                    <div className="stats-badge bg-gradient-to-r from-slate-lavender to-sunset-gold text-white px-3 py-1 rounded-full text-sm font-semibold opacity-80 transition-all duration-300">
                      {feature.stats}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-jungle-green mb-4">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Statistics Section */}
        <div className="mt-20 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="stat-item">
              <div className="text-4xl lg:text-5xl font-bold text-slate-lavender mb-2">
                15K+
              </div>
              <div className="text-jungle-green font-semibold">Happy Travelers</div>
            </div>
            <div className="stat-item">
              <div className="text-4xl lg:text-5xl font-bold text-sunset-gold mb-2">
                500+
              </div>
              <div className="text-jungle-green font-semibold">Destinations</div>
            </div>
            <div className="stat-item">
              <div className="text-4xl lg:text-5xl font-bold text-ceylon-red mb-2">
                98%
              </div>
              <div className="text-jungle-green font-semibold">Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="text-4xl lg:text-5xl font-bold text-deep-coral-red mb-2">
                24/7
              </div>
              <div className="text-jungle-green font-semibold">Support</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button 
            onClick={() => navigate('/contact')}
            className="btn-primary px-12 py-4 text-lg shadow-2xl hover:scale-105 transition-all duration-300 transform"
          >
            Start Planning Your Journey
            
          </button>
        </div>
      </div>
    </section>
  );
}
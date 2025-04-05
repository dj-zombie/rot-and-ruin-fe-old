'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
// import { trackNewsletterSignup } from '@/lib/analytics';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }
    
    setStatus('loading');
    
    try {
      // Using Shopify's customer creation endpoint to add subscribers
      // This will need to be connected to your Shopify Admin API
      const response = await fetch('/api/newsletter-signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      
      setStatus('success');
      setMessage('Thank you for subscribing to our newsletter!');
      
      // Track newsletter signup for analytics with enhanced data
      try {
        // trackNewsletterSignup(email, 'footer_signup_form');
        console.log('Newsletter signup tracked successfully');
      } catch (analyticsError) {
        console.error('Error tracking newsletter signup:', analyticsError);
        // Don't disrupt the user experience if analytics fails
      }
      
      setEmail('');
      
      // Reset the success message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
      
    } catch (error) {
      console.error('Newsletter signup error:', error);
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Failed to subscribe. Please try again later.');
    }
  };

  return (
    <div className="bg-black/30 backdrop-blur-sm p-6 border border-gray-800 relative overflow-hidden">
      {/* Blood corner decoration */}
      <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-[#8a0303] opacity-70 z-10"></div>
      <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-[#8a0303] opacity-70 z-10"></div>
      
      <h3 className="gothic-title text-xl mb-4">Join Our Coven</h3>
      <p className="text-gray-400 mb-6 text-sm">Subscribe to receive exclusive offers, new arrivals, and occult insights.</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="w-full bg-black/50 border border-gray-700 p-3 text-white placeholder:text-gray-500 focus:border-[#8a0303] transition-colors"
            disabled={status === 'loading'}
          />
        </div>
        
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full py-3 uppercase tracking-wider ${
            status === 'loading' 
              ? 'bg-gray-800 cursor-wait' 
              : 'bg-[#8a0303] hover:bg-[#6a0202] transition-colors'
          }`}
        >
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
        
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-2 text-sm ${status === 'error' ? 'text-red-500' : 'text-green-500'}`}
          >
            {message}
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default NewsletterSignup;

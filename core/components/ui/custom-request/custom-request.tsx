'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
// import { trackCustomRequestSubmission } from '@/lib/analytics';

interface CustomDesignRequestProps {
  isOpen: boolean;
  onClose?: () => void;
  productName?: string;
  images?: Array<{id: string; src: string; alt: string}>;
}

const CustomDesignRequest = ({ isOpen, onClose, productName = 'apparel', images }: CustomDesignRequestProps) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    designType: 'tee', // Default to t-shirts
    description: '',
    budget: '',
    timeline: 'standard', // standard, rush, flexible
    reference: '' // URL for reference image
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate required fields
      if (!formState.name || !formState.email || !formState.description) {
        throw new Error('Please fill in all required fields');
      }
      
      // Submit custom design request to the API
      const response = await fetch('/api/custom-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit your request');
      }
      
      // Show success toast notification
      toast.success('Your custom design request has been submitted. We\'ll contact you within 24 hours!');
      
      // Track custom design request submission for analytics
      try {
        // Parse budget as number if provided
        const budget = formState.budget ? parseFloat(formState.budget) : undefined;
        
        // trackCustomRequestSubmission({
        //   name: formState.name,
        //   email: formState.email,
        //   product: productName,
        //   details: `Type: ${formState.designType}, Timeline: ${formState.timeline}, Description: ${formState.description}`,
        //   budget: budget
        // });
        
        console.log('Custom design request tracked successfully');
      } catch (analyticsError) {
        console.error('Error tracking custom design request:', analyticsError);
        // Don't disrupt the user experience if analytics fails
      }
      
      // Reset form
      setFormState({
        name: '',
        email: '',
        designType: 'tee',
        description: '',
        budget: '',
        timeline: 'standard',
        reference: ''
      });
    } catch (error: any) {
      const errorMessage = error instanceof Error ? error.message : 'There was an error submitting your request. Please try again.';
      toast.error(errorMessage);
      console.error('Custom design request submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-black/20 border border-gray-800 rounded-lg p-6 mt-8">
      <h2 className="text-2xl gothic-title sinister-text mb-4">Request Custom Design</h2>
      <p className="text-gray-300 mb-6">
        Want something unique? We offer custom designed {productName} tailored to your specifications.
        Fill out the form below with your requirements and we'll get back to you with pricing and timeline.
      </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                Name <span className="text-[#8a0303]">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleInputChange}
                required
                className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                Email <span className="text-[#8a0303]">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleInputChange}
                required
                className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="designType" className="block text-sm font-medium text-gray-300 mb-1">
              Design Type
            </label>
            <select
              id="designType"
              name="designType"
              value={formState.designType}
              onChange={handleInputChange}
              className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
            >
              <option value="tee">T-Shirt</option>
              <option value="hoodie">Hoodie</option>
              <option value="jacket">Jacket</option>
              <option value="accessory">Accessory</option>
              <option value="other">Other (Specify in description)</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
              Design Description <span className="text-[#8a0303]">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formState.description}
              onChange={handleInputChange}
              rows={4}
              required
              placeholder="Describe your vision, concept, colors, style, etc."
              className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-1">
                Budget (USD)
              </label>
              <input
                type="text"
                id="budget"
                name="budget"
                value={formState.budget}
                onChange={handleInputChange}
                placeholder="Optional"
                className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
              />
            </div>
            
            <div>
              <label htmlFor="timeline" className="block text-sm font-medium text-gray-300 mb-1">
                Timeline
              </label>
              <select
                id="timeline"
                name="timeline"
                value={formState.timeline}
                onChange={handleInputChange}
                className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
              >
                <option value="standard">Standard (2-3 weeks)</option>
                <option value="rush">Rush (1 week, additional fee)</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </div>
          
          <div>
            <label htmlFor="reference" className="block text-sm font-medium text-gray-300 mb-1">
              Reference Image URL
            </label>
            <input
              type="url"
              id="reference"
              name="reference"
              value={formState.reference}
              onChange={handleInputChange}
              placeholder="Link to a reference image (optional)"
              className="w-full bg-black/30 border border-gray-700 text-white px-3 py-2 focus:border-[#8a0303] focus:outline-none"
            />
          </div>
          
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`glowing-btn bg-[#8a0303] text-white px-6 py-3 uppercase tracking-wider transition-colors duration-300 w-full ${isSubmitting ? 'opacity-70' : ''}`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </span>
              ) : 'Submit Custom Request'}
            </button>
          </div>
        </form>
      </div>
  );
};

export default CustomDesignRequest;

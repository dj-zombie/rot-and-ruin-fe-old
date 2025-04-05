'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
// import Image from 'next/image';
import { Image } from '~/components/image';
import pentagram from './pentagram.svg';

// Policy sections
const policySections = [
  {
    id: 'shipping',
    title: 'Shipping Policy',
    content: `
      <p class="mb-4">All orders are processed within 2-3 business days. Orders are not shipped or delivered on weekends or holidays.</p>
      
      <p class="mb-4">If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery. If there will be a significant delay in shipment of your order, we will contact you via email or telephone.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Shipping Rates & Delivery Times</h3>
      <ul class="list-disc pl-5 mb-4">
        <li>Standard Shipping (5-7 business days): $5.95</li>
        <li>Express Shipping (2-3 business days): $15.95</li>
        <li>Free shipping on all orders over $75</li>
      </ul>
      
      <p class="mb-4">Shipping charges for your order will be calculated and displayed at checkout.</p>
    `
  },
  {
    id: 'returns',
    title: 'Return Policy',
    content: `
      <p class="mb-4">All sales are final. No returns or refunds are accepted under any circumstances.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Final Sale Policy</h3>
      <p class="mb-4">Each piece in our collection is crafted with dark intent and purpose. Once purchased, it becomes bound to its new owner. No returns, exchanges, or refunds are permitted.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Important Notes</h3>
      <ul class="list-disc pl-5 mb-4">
        <li>Inspect your order upon receipt</li>
        <li>Contact us immediately if you receive a damaged item</li>
        <li>Review product details carefully before purchasing</li>
      </ul>
    `
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    content: `
      <p class="mb-4">This Privacy Policy describes how we collect, use, and share your personal information when you visit our website.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Personal Information We Collect</h3>
      <p class="mb-4">When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.</p>
      
      <p class="mb-4">Additionally, as you browse the Site, we collect information about the individual web pages that you view, what websites or search terms referred you to the Site, and information about how you interact with the Site.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">How We Use Your Personal Information</h3>
      <p class="mb-4">We use the information that we collect to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations).</p>
      
      <p class="mb-4">Additionally, we use this information to communicate with you, screen our orders for potential risk or fraud, and when in line with the preferences you have shared with us, provide you with information or advertising relating to our products or services.</p>
    `
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    content: `
      <p class="mb-4">By accessing our website, you are agreeing to be bound by these Terms of Service and agree that you are responsible for compliance with any applicable local laws.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Limitations</h3>
      <p class="mb-4">You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws).</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Accuracy of Information</h3>
      <p class="mb-4">We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only and should not be relied upon or used as the sole basis for making decisions without consulting primary, more accurate, more complete or more timely sources of information.</p>
      
      <h3 class="text-lg font-bold mt-4 mb-2">Modifications to Products and Prices</h3>
      <p class="mb-4">Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.</p>
    `
  }
];

export default function Policies() {
  const [activePolicy, setActivePolicy] = useState('shipping');
  const [bloodVisible, setBloodVisible] = useState(true);

  // Effect for random flickering of blood elements
  useEffect(() => {
    const interval = setInterval(() => {
      setBloodVisible(prev => !prev);
      setTimeout(() => setBloodVisible(prev => !prev), 50 + Math.random() * 200);
    }, 3000 + Math.random() * 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <main className="relative flex min-h-screen flex-col items-center justify-start p-4 md:p-24 pt-4 overflow-hidden">
        {/* Background blood splatter decorations */}
        <div className="absolute -right-10 top-20 opacity-20 pointer-events-none">
          <Image src={pentagram} alt="" width={300} height={300} className="animate-rotate-slow" />
        </div>
        <div className="absolute -left-10 bottom-20 opacity-20 pointer-events-none">
          <Image src={pentagram} alt="" width={300} height={300} className="animate-rotate-slow" />
        </div>
        <div className="absolute right-1/4 top-1/3 opacity-10 pointer-events-none">
          <Image src={pentagram} alt="" width={600} height={600} className="animate-rotate-slow" />
        </div>
        
        {/* Floating blood drops */}
        <div className={`absolute top-40 right-1/3 transition-opacity duration-300 ${bloodVisible ? 'opacity-40' : 'opacity-0'}`}>
          <div className="w-1.5 h-1.5 rounded-full bg-[#8a0303] animate-float"></div>
        </div>
        <div className="absolute top-60 left-1/4 opacity-40">
          <div className="w-2 h-2 rounded-full bg-[#8a0303] animate-float-delayed"></div>
        </div>
        
        <motion.div 
          className="w-full max-w-4xl relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold mb-6 gothic-title animate-flicker horror-shadow">Our Binding Terms</h1>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar navigation - Mobile dropdown */}
            <div className="md:hidden w-full mb-6">
              <div className="bg-black/80 p-4 rounded-lg border border-[#8a0303] blood-border shadow-lg relative overflow-hidden">
                <select 
                  value={activePolicy}
                  onChange={(e) => setActivePolicy(e.target.value)}
                  className="w-full bg-black/90 text-white border border-[#8a0303] p-3 rounded-md appearance-none gothic-title focus:outline-none focus:ring-2 focus:ring-[#8a0303]"
                  style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a0303' strokeWidth='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}
                >
                  {policySections.map((section) => (
                    <option key={section.id} value={section.id} className="bg-black">
                      {section.title}
                    </option>
                  ))}
                </select>
                
                {/* Blood drips */}
                <div className="absolute top-0 left-1/4 w-0.5 h-full overflow-hidden">
                  <div className="w-full bg-[#8a0303] animate-blood-drip"></div>
                </div>
                <div className="absolute top-0 right-1/4 w-0.5 h-full overflow-hidden">
                  <div className="w-full bg-[#8a0303] animate-blood-drip-delayed"></div>
                </div>
              </div>
            </div>
            
            {/* Sidebar navigation - Desktop version */}
            <div className="hidden md:block md:w-1/4">
              <div className="sticky top-24 bg-black/80 p-4 rounded-lg border border-[#8a0303] blood-border shadow-lg relative overflow-hidden">
                {/* Blood drip effect */}
                <div className="absolute top-0 left-10 w-0.5 h-full overflow-hidden">
                  <div className="w-full bg-[#8a0303] animate-blood-drip"></div>
                </div>
                <div className="absolute top-0 right-10 w-0.5 h-full overflow-hidden">
                  <div className="w-full bg-[#8a0303] animate-blood-drip-delayed"></div>
                </div>
                
                <h2 className="text-lg font-bold mb-4 gothic-title sinister-text">Pacts & Covenants</h2>
                <nav>
                  <ul className="space-y-2">
                    {policySections.map((section, index) => (
                      <li key={section.id}>
                        <motion.button
                          onClick={() => setActivePolicy(section.id)}
                          whileHover={{ scale: 1.02 }}
                          className={`group w-full text-left px-3 py-2 rounded-md transition duration-200 ${
                            activePolicy === section.id
                              ? 'bg-[#350101] font-medium sinister-text horror-shadow'
                              : 'hover:bg-black/50 dark:hover:bg-gray-900'
                          }`}
                        >
                          <span className="flex items-center">
                            <span className={`mr-2 transition-all duration-300 ${activePolicy === section.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'}`}>†</span>
                            {section.title}
                          </span>
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
            
            {/* Content area */}
            <div className="md:w-3/4">
              <motion.div
                key={activePolicy}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-black/80 p-6 rounded-lg border border-[#8a0303] blood-border shadow-lg relative"
              >
                {/* Page corner effect */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-transparent border-r-black/20 z-10"></div>
                <div className="absolute top-0 right-0 w-6 h-6 flex items-center justify-center">
                  <span className="text-[#8a0303] text-xs">†</span>
                </div>
                
                <h2 className="text-2xl font-bold mb-4 gothic-title sinister-text animate-flicker">
                  {policySections.find(p => p.id === activePolicy)?.title}
                </h2>
                <div 
                  dangerouslySetInnerHTML={{ 
                    __html: policySections.find(p => p.id === activePolicy)?.content || '' 
                  }}
                  className="prose dark:prose-invert max-w-none prose-headings:sinister-text prose-headings:horror-shadow prose-a:text-[#8a0303] hover:prose-a:text-red-600 prose-a:transition-colors prose-p:ghost-text"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
}

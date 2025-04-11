'use client';

import { Image } from '~/components/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Import all images
import bloodSplatter1 from './blood-splatter-1.svg';
import bloodSplatter2 from './blood-splatter-2.svg';
import product17 from './product-17.png';
import product15 from './product-15.png';
import djzombie from './djzombie.jpg';
import sydney from './sydney.jpg';
import pentagram from './pentagram.svg';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0000] to-[#130005] relative overflow-hidden">
      {/* Blood splatter decorations */}
      <div className="absolute top-40 right-10 w-40 h-40 opacity-20 pointer-events-none">
        <Image 
          src={bloodSplatter1}
          alt="" 
          width={160} 
          height={160} 
          className="w-full h-full object-contain"
        />
      </div>
      
      <div className="absolute bottom-60 left-10 w-40 h-40 opacity-20 pointer-events-none">
        <Image 
          src={bloodSplatter2}
          alt="" 
          width={160} 
          height={160} 
          className="w-full h-full object-contain"
        />
      </div>
      
      {/* Floating blood drops */}
      <div className="absolute top-1/4 right-20 w-2 h-2 bg-[#8a0303] rounded-full animate-float"></div>
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-[#8a0303] rounded-full animate-float-delayed"></div>
      
      <div className="pt-24 pb-16 px-4 max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-5xl gothic-title sinister-text mb-2 animate-flicker horror-shadow">Our Dark Vision</h1>
          <div className="relative">
            <p className="text-gray-400 ghost-text">The cursed tale behind Rot and Ruin</p>
            
            {/* Blood drip effect */}
            <div className="absolute left-1/2 -ml-0.5 top-full w-0.5 overflow-hidden">
              <motion.div 
                className="w-full bg-[#8a0303]" 
                initial={{ height: 0 }}
                animate={{ height: '3rem' }}
                transition={{ duration: 4, ease: [0.43, 0.13, 0.23, 0.96] }}
              />
            </div>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-square mb-6 blood-border animate-pulse-glow overflow-hidden">
              <Image 
                src={product17}
                alt="Rot and Ruin Origins"
                fill
                className="object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            
            <div className="relative aspect-square blood-border animate-pulse-glow overflow-hidden">
              <Image 
                src={product15}
                alt="Rot and Ruin Studio"
                fill
                className="object-cover hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-2xl gothic-title sinister-text mb-4 animate-flicker">Origins <span className="text-sm text-gray-500">(Est. 1866)</span></h2>
            <p className="text-gray-300 mb-6">
              Born from the shadows in 2019, Rot and Ruin emerged as a response to the sanitized, 
              mass-produced fashion landscape. Our founder, drawn to the macabre and gothic aesthetic,
              sought to create apparel that embraces darkness rather than shying away from it.
            </p>
            
            <h2 className="text-2xl gothic-title sinister-text mb-4 animate-flicker">Our Dark Covenant</h2>
            <p className="text-gray-300 mb-6 ghost-text">
              We worship the beauty of eternal darkness. Each cursed piece in our collection is a celebration of 
              the mysterious, the occult, and the sinister undercurrents that have always haunted humanity's nightmares.
              Our garments aren't merely clothing—they're pacts sealed in blood for those who dare to walk between the realms.
            </p>
            
            <h2 className="text-2xl gothic-title sinister-text mb-4 animate-flicker">Dark Craftsmanship</h2>
            <p className="text-gray-300 mb-6 ghost-text">
              Every design begins with a nightmare, a whispered legend, or a forbidden ritual. Our coven of 
              artisans conjures these dark visions into reality through blood sacrifices, ancient techniques, 
              and sustainable practices from beyond the veil. We collaborate with craftspeople who have 
              signed our unholy pact, ensuring the authenticity and power of each creation.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Link 
                href="/nocturne-supply" 
                className="glowing-btn bg-[#8a0303] text-white px-6 py-3 uppercase tracking-wider self-start border border-[#8a0303] animate-pulse-glow"
              >
                Enter The Void
              </Link>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-2xl gothic-title sinister-text mb-6 animate-flicker">The Harbingers of Darkness</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                name: 'DJ Zombie',
                role: 'Founder & Creative Director',
                image: djzombie
              },
              {
                name: 'Batty von Bat',
                role: 'Lead Designer',
                image: sydney
              }
            ].map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                className="bg-black/40 p-4 blood-border animate-pulse-glow relative overflow-hidden group"
                whileHover={{ scale: 1.03 }}
              >
                {/* Blood drip on hover */}
                <div className="absolute top-0 left-1/2 -ml-0.5 w-0.5 h-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-full bg-[#8a0303] animate-blood-drip"></div>
                </div>
                
                <div className="relative aspect-square mb-4 overflow-hidden">
                  <Image 
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-[30%]"
                  />
                  
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Pentagram overlay on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                    <Image 
                      src={pentagram}
                      alt="" 
                      width={80} 
                      height={80} 
                      className="animate-rotate-slow"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-1 horror-shadow group-hover:text-[#8a0303] transition-colors duration-500">{member.name}</h3>
                <p className="text-sm text-gray-400 ghost-text">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}